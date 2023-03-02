import React, {memo, useCallback, useState, useContext } from "react";
import { Layout, Button} from 'antd';
import { 
    FacebookFilled,
    MailFilled,
    InstagramFilled,
    TwitterOutlined

} from '@ant-design/icons'
import HeaderComp from "../components/Header";
import Signup from "../components/Modal/Signup";


const { Content, Footer} = Layout;



const MainLayout = (props) => {

    const [isSignupModalVisible, setIsSignupModalVisible] = useState(false);
    const handleSignUpModalClose = useCallback(() => {
        setIsSignupModalVisible(false);
    })
  

    return (
        <Layout
            className={"main-page"} 
        >
            <HeaderComp/>
            
            <Content
                style={{
                    marginLeft: "5%",
                    marginRight: "5%"
                }}
            >
                {props.content}

            </Content>
            <Footer className="footer">
                <div className="signup">Đăng kí tài khoản 
                    <Button
                        className="sign-up"
                        onClick={() => setIsSignupModalVisible(true)} 
                        type="primary"
                    >Đăng kí</Button>
                </div>
                <Signup
                    isModalVisible={isSignupModalVisible}
                    onClose={handleSignUpModalClose}
                />
                <div className="social">
                    <div className="social-item"><FacebookFilled style={{fontSize: 20}}/></div>
                    <div className="social-item"><TwitterOutlined style={{fontSize: 20}}/></div>
                    <div className="social-item"><InstagramFilled style={{fontSize: 20}}/></div>
                    <div className="social-item"><MailFilled style={{fontSize: 20}}/></div>
                </div>
                <div className="copyright">
                    2023 © All Rights Reserved 
                </div>
            </Footer>
        </Layout>
    );
   
};
export default memo(MainLayout);
