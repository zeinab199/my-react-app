import React from 'react';
import OrderBrand from './OrderBrand/OrderBrand'
import classes from './Order.module.css'

const order = (props) => {
    let transformBrands = Object.keys(props.brands)
        .map(bkey => {
            // console.log(props.brands[bkey]);
            return [...Array(props.brands[bkey])].map((_, i) => {
                return <OrderBrand key={bkey + i} type={bkey} />
            })
        })
        .reduce((arr, el) => {
            return arr.concat(el)
        }, [])
    if (transformBrands.length === 0) {
        transformBrands = <p className={classes.nullBrands}>لطفا کالای مورد نیاز خود را انتخاب کنید</p>
    }
    return (
        <div className="container">
            <OrderBrand type="office" />
            {transformBrands}
        </div>
        )
}
export default order;