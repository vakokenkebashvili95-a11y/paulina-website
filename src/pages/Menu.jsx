import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import gogo from '../images/gogona.jpg';



const Menu = () => {
    return (

        <Wrapper>

          <Image src={gogo} alt="gogo" />


            <Menulist>

                <Li><Link to="/">Home</Link></Li>
                <Li><Link to="/blog">Blog</Link></Li>       
                <Li><Link to="/about">About</Link></Li>
                <Li><Link to="/newsletter">Newsletter</Link></Li>
            </Menulist>
        </Wrapper>


    )
}

export default Menu


const Wrapper = styled.div`
    width: 100%;
    height: 60px;
    display: flex;
    align-items: center;
    padding: 0 20px;
    margin-left: 30%;

`

const Li = styled.li`
  display: inline-block;
  margin-left: 60px;
  font-size: 18px;
  margin-top: 0px;
  

  &:hover {
    border-bottom: 2px solid #93CEFC;
    cursor: pointer;
  }
`


const Menulist = styled.div`
  width: 680px;
  height: 70px;
  background-color: white;
  padding-top: 5px;
  border-radius: 20px;
  margin-top: 80px;
  
  
`

const Image = styled.img`
  width: 64px;
  height: 64px;
  border-radius: 12px;
  margin-left: 10px;
  margin-top: 20px;

`