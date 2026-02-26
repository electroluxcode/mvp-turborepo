/**
 * repro char bug 调试页
 * 访问 http://localhost:3007/repro-debug
 * 与 stylis 在同一 chunk 环境下，观察 repro 是否触发 char is not defined
 */
import { useState, useEffect } from 'react'
import styled from '@emotion/styled'
import { comment } from 'repro'

const StyledDiv = styled.div`color: blue;`

export default function ReproDebug() {
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    console.log('[repro-debug] 开始调用 comment()')
    try {
      const r = comment()
      console.log('[repro-debug] comment() 成功:', r)
      setResult(r)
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
