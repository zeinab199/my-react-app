import React, { Component } from 'react'
import Wrapper from '../../hoc/Wrapper/Wrapper'
import classes from './OrderSummary.module.css'
import Button from '../UI/Button/Button'

class OrderSummary extends Component {
    componentWillUpdate() {
        console.log("[Order Summary] will updated")
    }

    render() {
        const brandsSummary = Object.keys(this.props.brands)
            .map(bkey => {
                return <li key={bkey}><span>{bkey}</span>: {this.props.brands[bkey]}</li>
            })
        return (
            <Wrapper>
                <div className={classes.orderMain}>
                    <h4>اقلام سفارشی شما</h4>
                    <p>اقلامی که شما سفارش دادید شامل موارد زیر است : </p>
                    <ul>
                        {brandsSummary}
                    </ul>
                    <hr />
                    <p>جهت ادامه یکی از دکمه های زیر را انتخاب کنید :</p>
                    <Button btnType="btn-success" clicked={this.props.purchaseCheckout}>پرداخت نهایی</Button>
                    <Button btnType="btn-warning pull-left" clicked={this.props.purchaseContinue}> ادامه خرید</Button>
                </div>

            </Wrapper>
            )
    }
}
export default OrderSummary;