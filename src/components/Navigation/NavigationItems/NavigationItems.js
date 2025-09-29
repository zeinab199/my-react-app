import React from 'react';
import classes from './Navigationitems.module.css'
import NavigationItem from './NavigationItem/NavigationItem'

const navigationItems = (props) => (
    <ul className={classes.NavigationItems}>
        {!props.isAuth? (
        <NavigationItem link="/authentication"> ورود</NavigationItem>

        ) : (
                <NavigationItem link="/logout"> خروج</NavigationItem>
                )}
        <NavigationItem link="/" exact>ثبت سفارش</NavigationItem>
        <NavigationItem link="/checkout"> پرداخت</NavigationItem>
    </ul>
)

export default navigationItems;