/**
 * repro char bug 调试页
 * 访问 http://localhost:3007/repro-debug
 * 与 stylis 在同一 chunk 环境下，观察 repro 是否触发 char is not defined
 *
 * 复现方式：pages 内提取 stylis-fake + 引用 repro 包 + emotion/styled
 */
import { useState, useEffect } from 'react'
import styled from '@emotion/styled'
import { comment, char } from 'repro'
// stylis-fake 包，与 repro 同 chunk 时易触发 char is not defined


const StyledDiv = styled.div`color: blue;`

export default function ReproDebug() {
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    console.log('[repro-debug] 开始调用 comment()', char)
    try {
      // 先尝试 repro 包的 comment（易触发 char is not defined）
      const r = comment()
      console.log('[repro-debug] comment() 成功:', r)
      setResult('repro: ' + r)
    } catch (e) {
      console.error('[repro-debug] comment() 报错:', e)
      setError(e)
    }
  }, [])

  return (
    <StyledDiv style={{ padding: 24, fontFamily: 'monospace' }}>
      <h1>repro char bug 调试</h1>
      <p>mini-demo 环境，repro 与 stylis/emotion 同 chunk</p>
      {error ? (
        <p style={{ color: 'red' }}><strong>错误：</strong> {error.message}</p>
      ) : result !== null ? (
        <p><strong>结果：</strong> {result}</p>
      ) : (
        <p>加载中...</p>
      )}
    </StyledDiv>
  )
}
