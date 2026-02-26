import React from "react";
import { Mui, makeStyles, Muicon } from '@/lib/material';
import { withTranslation } from 'next-i18next';
import { useRouter } from 'next/router';

const Auth = ({ t, children, title }) => {


    const [loading, setLoading] = React.useState(false);


    React.useEffect(() => {
      

    }, []);

    if (loading) {
        return <div></div>;
    }

    return (

        <React.Fragment>

            <Mui.Grid container component="main" spacing={0} className="bg-color" direction="column" alignItems="stretch">
                <Mui.Grid container component="main" spacing={0} className="contLog" direction="column" alignItems="center">
                    <Mui.CssBaseline />
                    <Mui.Grid item xs={12} sm={8} md={5} component={Mui.Paper} elevation={6} square>
                        <div className="paper" style={{ maxHeight: '90vh', overflow: 'auto' }}>
                            {children}

                        </div>
                    </Mui.Grid>
                </Mui.Grid>
            </Mui.Grid>
        </React.Fragment>
    );
}

Auth.getInitialProps = async () => ({
    namespacesRequired: ['etiquetas'],
})

export default withTranslation("etiquetas")(Auth);