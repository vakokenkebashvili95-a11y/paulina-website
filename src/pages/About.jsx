import React from "react";
import styled from "styled-components";
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { SiFrontendmentor } from 'react-icons/si';
import otaxi from '../images/otaxi.jpg';



const About = () => {
    return (
        <Main>
            <H1>About Me</H1>
            <P>Hi, I’m Paulina! Ever since I can remember, I’ve had a passion for creativity and problem-solving. That’s what led me to the world of front-end web development. There’s something magical about seeing an idea come to life in the browser—whether it’s a simple layout experiment or a complex interface for a bigger project. <br /> <br />

                When I’m not coding, I love getting lost in a good book. My taste is pretty eclectic: I’ll happily read everything from fantasy novels to biographies of tech pioneers. Reading helps me unwind and often sparks new ideas for my coding projects. <br /> <br />


                Another big passion of mine is the great outdoors. Hiking allows me to disconnect from the digital world and reconnect with nature. I love challenging hikes with rewarding views at the top. And if I’m not on the trails, you might catch me rock climbing. The combination of mental focus and physical endurance is a perfect parallel to tackling tough coding challenges! <br /> <br />



                Some of my favorite books:
                <br /> <br />

                <b>“The Pragmatic Programmer” </b> by Andrew Hunt and David Thomas (for helpful insights into software development) <br />
                <b>“Ready Player One”</b> by Ernest Cline (for some futuristic escapism) <br />
                <b>“The Hobbit”</b> by J.R.R. Tolkien (for a bit of fantasy fun) <br />
                <b>“Educated”</b> by Tara Westover (for incredible inspiration) <br />

                I absolutely love my workspace as a place that inspires me to do my best work, so I thought I’d share it with you:
            </P>
            <Img src={otaxi} alt="otaxi" />
            <P>I hope this blog not only documents my growth but also helps others see that coding can be for everyone. Thanks for joining me on this journey!</P>
            <H2>Follow me</H2>
            <Socialicons>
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
            </Socialicons> <hr />

            <Paragraph2>Made with ❤️ and ☕️</Paragraph2>

            <Social>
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
            </Social>




        </Main>
    )
}

export default About

const Main = styled.div`
    width: 600px;
    height: 1404px;
    margin-left: 30%;
`

const H1 = styled.h1`
    font-weight: 800;
    font-size: 32px;
    line-height: 130%;
    letter-spacing: -0.5px;
    color: #34302D;
    &:hover{
        cursor: pointer;
        border-bottom: 4px solid #93CEFC;
    }
`
const P = styled.p`
    font-weight: 400;
    font-size: 18px;
    line-height: 150%;
    letter-spacing: -0.2px;
`

const Img = styled.img`
    width: 600px;
    height: 368px;
`

const H2 = styled.h2`
    font-weight: 600;
    font-size: 24px;
    line-height: 130%;
    letter-spacing: -0.5px;
    color: #34302D;
`


const Pp = styled.p`
    font-weight: 400;
    font-size: 16px;
    line-height: 130%;
    letter-spacing: -0.2px;
`
const Socialicons = styled.div`
  display: flex;
  margin-top: 10px;
  margin-left: 5px;
  gap: 20px;
  font-size: 24px;
  cursor: pointer;
  color: black;

`
const Social = styled.div`
  display: flex;
  margin-top: 80px;
  gap: 20px;
  font-size: 16px;
  cursor: pointer;
  color: black;
  margin-left: 75%;
  margin-top: -30px;
`
const Paragraph2 = styled.p`
  font-weight: 400;
  font-size: 16px;
  line-height: 130%;
  letter-spacing: -0.2px;
  color: #4A4846;
  font-style: italic;
  margin-top: 40px;
`