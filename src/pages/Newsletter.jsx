import React from "react";
import styled from "styled-components";
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { SiFrontendmentor } from 'react-icons/si';

const Newsletter = () => {
    return (
        <Div>
            <H1>Newsletter</H1>
            <Paragraph>Want to stay updated on my latest articles,
                coding tutorials, and personal adventures? Sign up for my newsletter! It’s a simple way to keep track of new posts and occasional coding tips I discover. Just drop your email in the sign-up box,
                and I’ll send you updates whenever there’s something new to share.</Paragraph>
            <Paragraph2>I’d love to have you along for the ride and also hear about your own journey!</Paragraph2>
            <Paragraph>Email Address</Paragraph>
            <Input type="email" placeholder="email@example.com" />
            <Button type="submit">Stay updated</Button>
             <Paragraphsmall>Unsubscribe anytime. No spam, I promise 🙂</Paragraphsmall>
            <hr />
           
            
            <Paragraphv>Made with ❤️ and ☕️</Paragraphv>

            <Socialicons2>
                <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer">
                    <FaTwitter />
                </a>
                <a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer">
                    <FaGithub />
                </a>
                <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin />
                </a>
                <a href="https://www.frontendmentor.io/profile/yourprofile" target="_blank" rel="noopener noreferrer">
                    <SiFrontendmentor />
                </a>
            </Socialicons2>
        </Div>
    )
}



export default Newsletter;

const Div = styled.div`
    width: 600px;
    height: 842px;
    margin-left: 30%;
`

const H1 = styled.h1`
    font-weight: 800;
    font-size: 32px;
    line-height: 130%;
    letter-spacing: -0.5px;
    color: #34302D;
    margin-top: 40px;
    &:hover {
        cursor: pointer;
        border-bottom: 4px solid #93CEFC;
    }

`
const Paragraph = styled.p`
    font-weight: 400;
    font-size: 18px;
    line-height: 150%;
    letter-spacing: -0.2px;
`
const Paragraph2 = styled.p`
    font-weight: 600;
    font-size: 20px;
    line-height: 130%;
    letter-spacing: -0.5px;
    color: #34302D;
`
const Input = styled.input`
    width: 600px;
    height: 51px;
    border-radius: 10px;
    border: 3px solid #DEDCDA;
    padding-left: 15px;

`
const Button = styled.button`
    width: 158px;
    height: 51px;
    background-color: #93CEFC;
    border-radius: 10px;
    font-size: 18px;
    font-weight: 500;
    color: #1C1A19;
    margin-top: 20px;
    &:hover {
        cursor: pointer;
        background-color: #75B0DE;
        }
`
const Paragraphv = styled.p`
  font-weight: 400;
  font-size: 16px;
  line-height: 130%;
  letter-spacing: -0.2px;
  color: #4A4846;
  font-style: italic;
`
const Socialicons2 = styled.div`
  display: flex;
  margin-top: -20px;
  gap: 20px;
  font-size: 16px;
  cursor: pointer;
  color: black;
  margin-left: 75%;
  margin-top: -30px;

`
const Paragraphsmall = styled.p`
    font-weight: 400;
    font-size: 16px;
    line-height: 130%;
    letter-spacing: -0.2px;
    color: #4A4846;
    margin-bottom: 400px;
    
`

