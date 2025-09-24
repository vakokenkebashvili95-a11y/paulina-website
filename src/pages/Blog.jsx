import React from "react";
import styled from "styled-components";
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { SiFrontendmentor } from 'react-icons/si';



const Blog = () => {
    return (
        <Div>
            <H1>My Articles</H1>
            <Pp>Below are all my
                recent blog posts. Click on any title to read the full article.</Pp>
            <P>Balancing Hobbies
                and Coding: How Hiking and Rock Climbing Help Me Stay Motivated</P>
            <Pp>February 18, 2025</Pp>
            <Pp>Thoughts on maintaining energy and focus through outdoor activities and exercise.</Pp>

            <P>Reading for Inspiration: 5 Books That Shaped My Coding Journey</P>
            <Pp>February 15, 2025</Pp>
            <Pp>A few of my favorite books,
                both fiction and non-fiction, that keep me motivated.</Pp>
            <P>Overcoming Imposter Syndrome as a New Developer</P>
            <Pp>February 10, 2025</Pp>
            <Pp>Some tips and personal reflections
                on dealing with self-doubt when learning to code.</Pp>
            <P>Exploring the World of Responsive Design</P>
            <Pp>February 4, 2025</Pp>
            <Pp>Some tips and personal
                reflections on dealing with self-doubt when learning to code.</Pp>
            <P>Exploring the World of Responsive Design</P>
            <Pp>February 4, 2025</Pp>
            <Pp>The importance of making websites look great on different devices.</Pp>
            <P>My Favorite Dev Tools for Productivity</P>
            <Pp>January 29, 2025</Pp>
            <Pp>A quick look at the tools I rely on, from code editors to browser extensions.</Pp>
            <P>Understanding JavaScript Basics</P>
            <Pp>January 28, 2025</Pp>
            <Pp>My adventure into JavaScript’s fundamentals—variables,
                functions, loops, and more.</Pp>
            <P>Learning HTML & CSS: My First Week</P>
            <Pp>January 16, 2025</Pp>
            <Pp>A recap of my first steps in web development,
                from basic tags to styling techniques.</Pp>
            <P>Why I Chose Front-End Web Development</P>
            <Pp>January 12, 2025</Pp>
            <Pp>I share the reasons behind
                my shift to front-end development and why this path excites me.</Pp>
                <hr />
            <Paragraph2>Made with ❤️ and ☕️</Paragraph2>

            <Socialicons1>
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
            </Socialicons1> 
        </Div> 
    )
}

export default Blog

const Div = styled.div`
    width: 600px;
    height: 1357px;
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

const Pp = styled.p`
    font-weight: 400;
    font-size: 18px;
    line-height: 150%;
    letter-spacing: -0.2px;
    color: #4A4846;
`

const P = styled.p`
    font-weight: 600;
    font-size: 20px;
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
const Socialicons1 = styled.div`
  display: flex;
  margin-top: -80px;
  gap: 20px;
  font-size: 16px;
  cursor: pointer;
  color: black;
  margin-left: 75%;
  margin-top: -30px;

`

