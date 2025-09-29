import React, {Component} from 'react';
import classes from './OrderBrand.module.css';
import PropTypes from 'prop-types'

class OrderBrand extends Component {
    render() {
        let brand = null;
        switch (this.props.type) {
            case ('office'):
                brand = <div className={classes.office}>ماشین های اداری :</div>
                break;
            case ('printer'):
                brand = <div className={classes.printer}>پرینتر</div>
                break;
            case ('copy'):
                brand = <div className={classes.copy}>دستگاه کپی</div>
                break;
            case ('stationary'):
                brand = <div className={classes.stationary}>لوازم تحریر</div>
                break;
            default:
                brand = null;
        }
        return brand;
    }
}
OrderBrand.propTypes = {
    type:PropTypes.string.isRequired
}

export default OrderBrand;