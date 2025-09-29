import React from 'react'
import Wrapper from '../../../hoc/Wrapper/Wrapper'
import OrderControl from './OrderControl/OrderControl'
import classes from './OrderControls.module.css'

const controls = [
    {label:'پرینتر',type:'printer'},
    {label:'دستگاه کپی',type:'copy'},
    {label:'لوازم تحریر',type:'stationary'}
]

const Ordercontrols = (props) => {
    return (
        <Wrapper>
            <div className={classes.mainBackground}>
                <p>  قیمت کل :<strong>{props.price} تومان </strong></p>
                {controls.map(ctrl => (
                    <OrderControl key={ctrl.label}
                        label={ctrl.label}
                        added={() => props.brandAdded(ctrl.type)}
                        removed={() => props.brandRemoved(ctrl.type)}
                        disabled={props.disabled[ctrl.type]}
                    />
                ))}
                <button className="btn btn-primary" disabled={!props.purchasable} onClick={props.ordered}>{props.isAuth?'خرید':'جهت خرید ابتدا وارد شوید'}</button>
            </div>
        </Wrapper>
        
        )
}
export default Ordercontrols;