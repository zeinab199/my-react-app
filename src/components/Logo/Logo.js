import React from 'react'
import myLogo from '../../assets/images/logo.jpg'
import classes from './Logo.module.css'

const logo = (props) => (
    <div className={classes.Logo}>
        <img src={myLogo} alt="لوگو سایت ماشین های اداری" />
    </div>
    )
   
export default logo;