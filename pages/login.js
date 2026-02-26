import React from "react";
import { Mui } from '@/lib/material';
import { withTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { Formik } from "formik";
import * as Yup from 'yup';

function validateForm(t) {
    return Yup.object().shape({
        username: Yup.string().required(t("requerido")).nullable(),
        password: Yup.string().required(t("requerido")).nullable()
    });
}

const Login = function SignInSide({ t }) {
    const [isLoading, setLoading] = React.useState(false);

    const callLogin = async (values) => {
        setLoading(true);
        try {
            values.hostname = window.location.hostname;
            console.log("Login attempt:", values);
            // Aquí iría la llamada al API
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Estilos inline para la POC
    const containerStyle = {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        padding: '20px'
    };

    const paperStyle = {
        padding: '40px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        backgroundColor: '#ffffff',
        width: '100%',
        maxWidth: '400px'
    };

    const titleStyle = {
        marginBottom: '30px',
        textAlign: 'center',
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#333'
    };

    const formStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
    };

    const buttonStyle = {
        marginTop: '10px',
        padding: '12px',
        fontSize: '16px'
    };

    const linkStyle = {
        marginTop: '15px',
        textAlign: 'center'
    };

    const linkAnchorStyle = {
        color: '#1976d2',
        textDecoration: 'none',
        fontSize: '14px'
    };

    return (
        <div style={containerStyle}>
            <div style={paperStyle}>
                <h1 style={titleStyle}>Login</h1>
                <Formik
                    initialValues={{
                        username: "",
                        password: ""
                    }}
                    validateOnBlur={false}
                    validationSchema={validateForm(t)}
                    onSubmit={callLogin}
                >
                    {props => {
                        const {
                            values,
                            touched,
                            errors,
                            isSubmitting,
                            handleChange,
                            handleSubmit,
                            handleBlur
                        } = props;

                        return (
                            <form onSubmit={handleSubmit} style={formStyle}>
                                <Mui.TextField
                                    disabled={isSubmitting || isLoading}
                                    fullWidth
                                    value={values.username}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    label={t("usuario_correo")}
                                    name="username"
                                    autoFocus
                                    error={errors.username && touched.username}
                                    helperText={errors.username && touched.username ? errors.username : ""}
                                    variant="outlined"
                                />
                                <Mui.TextField
                                    disabled={isSubmitting || isLoading}
                                    fullWidth
                                    value={values.password}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    name="password"
                                    label={t("password")}
                                    error={errors.password && touched.password}
                                    type="password"
                                    helperText={errors.password && touched.password ? errors.password : ""}
                                    variant="outlined"
                                />

                                <Mui.Button
                                    type="submit"
                                    fullWidth
                                    disabled={isSubmitting || isLoading}
                                    variant="contained"
                                    color="primary"
                                    style={buttonStyle}
                                >
                                    {isLoading ? t("cargando") || "Cargando..." : t("ingresar")}
                                </Mui.Button>

                                <div style={linkStyle}>
                                    <a href="/recovery" style={linkAnchorStyle}>
                                        {t("olvido_password")}
                                    </a>
                                </div>
                            </form>
                        );
                    }}
                </Formik>
            </div>
        </div>
    );
}

export const getStaticProps = async ({ locale }) => {
    return {
        props: {
            ...(await serverSideTranslations(locale, ['etiquetas'])),
        },
    };
}

export default withTranslation('etiquetas')(Login);
