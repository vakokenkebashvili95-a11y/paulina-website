import React from "react";
import styled from "styled-components";
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { SiFrontendmentor } from 'react-icons/si';


const Home = () => {
    return (
        
            <Main>

                <Info>
                    <H1>Hi, I’m Paulina 👋</H1>
                    <P>I’m on a journey to become a front-end web developer. I love building little projects, trying out new coding techniques, and sharing what I learn along the way. When I’m not at my desk, you’ll find me reading, hiking through the mountains, or challenging myself on rock-climbing walls.

                        I started this blog to document my progress, keep myself accountable, and hopefully inspire anyone else who’s learning to code. Welcome to my corner of the internet, and thanks for stopping by!</P>

                </Info>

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
                </Socialicons>

                <Divtwo>
                    <H1>Latest Articles</H1>
                    <Paragraph>Balancing Hobbies and Coding: How Hiking and Rock Climbing Help Me Stay Motivated</Paragraph>
                    <Paragraph2>February 18, 2025</Paragraph2>

                    <Paragraph>Reading for Inspiration: 5 Books That Shaped My Coding Journey</Paragraph>
                    <Paragraph2>February 15, 2025</Paragraph2>

                    <Paragraph>Overcoming Imposter Syndrome as a New Developer</Paragraph>
                    <Paragraph2>February 10, 2025</Paragraph2>

                    <Paragraph>Exploring the World of Responsive Design</Paragraph>
                    <Paragraph2>February 4, 2025</Paragraph2>

                    <Paragraph>My Favorite Dev Tools for Productivity</Paragraph>
                    <Paragraph2>January 29, 2025</Paragraph2>
                    <Paragraph3>View all articles</Paragraph3>
                    <hr />
                    <Paragraph2>Made with ❤️ and ☕️</Paragraph2>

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


                </Divtwo>



            </Main>

        
    )
}


export default Home


const Main = styled.div`
  width: 680px;
  height: 1160px;
  margin-left: 400px;
`

const List = styled.ul`
  display: flex;
  margin-left: 50%;
  gap: 30px;
  color: #4A4846;
  list-style: none;
  font-size: 16px;
  font-weight: 400;
  line-height: 130%;
  margin-top: -45px;
`

const Li = styled.li`

&:hover{
  border-bottom: 2px solid #93CEFC;
  cursor: pointer;
  font-size: 17px;
}
`

const Info = styled.div`
  width: 680px;
  height: 350px;
  padding: 20px 20px 20px 20px;
`

const H1 = styled.h1`
  font-size: 32px;
  font-weight: 800;
  color: #34302D;

  &:hover{
    border-bottom: 4px solid #93CEFC;
    cursor: pointer;
  }
`
const P = styled.p`
  font-weight: 400;
  font-size: 18px;
  line-height: 150%;
  color: #4A4846;
  letter-spacing: -0.2px;
  padding-right: 50px;
`


const Divtwo = styled.div`
  width: 600px;
  height: 530px;
  padding: 20px 20px 20px 20px;
  
`
const Paragraph = styled.p`
  font-size: 20px;
  font-weight: 600;
  line-height: 130%;
  letter-spacing: -0.5px;
  color: #34302D;

`
const Paragraph2 = styled.p`
  font-weight: 400;
  font-size: 16px;
  line-height: 130%;
  letter-spacing: -0.2px;
  color: #4A4846;
  font-style: italic;
`

const Paragraph3 = styled.p`
  width: 123px;
  height: 27px;
  gap: spacing/100;
  
`
const Socialicons = styled.div`
  display: flex;
  margin-top: -80px;
  margin-left: 20px;
  gap: 20px;
  font-size: 24px;
  cursor: pointer;
  color: black;
`
const Socialicons2 = styled.div`
  display: flex;
  margin-top: -80px;
  gap: 20px;
  font-size: 16px;
  cursor: pointer;
  color: black;
  margin-left: 75%;
  margin-top: -30px;
`
