import React from 'react'
import Wrapper from '../../../hoc/Wrapper/Wrapper'
import Order from '../../Order/Order'
import Button from '../../UI/Button/Button'

const checkoutSummary = (props) => {
    return (
        <Wrapper>
            <div className='container'>
                <h3>سفارش شما به شرح زیر می‌باشد. امیدواریم لذت کافی را ببرید</h3>
                <div>
                    <Order brands={props.brands} />
                </div>
                <div className="text-right">
                    <Button btnType="btn-success" clicked={props.checkoutFinal}>ثبت اطلاعات</Button>
                    <Button btnType="btn-warning pull-left" clicked={props.checkoutCancel}> انصراف</Button>
                </div>
            </div>                     
        </Wrapper>
        )
}
export default checkoutSummary;