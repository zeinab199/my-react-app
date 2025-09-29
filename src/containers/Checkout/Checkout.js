import React, { Component } from 'react'
import { connect } from 'react-redux'
import CheckoutSummary from '../../components/OrderCheck/CheckoutSummary/CheckoutSummary'
import ContactData from './ContactData/ContactData'
import { Route } from 'react-router-dom'

class Checkout extends Component {
    //state = {
    //    brands:null,
    //    totalPrice:0
    //}
    checkoutFinalHandler = () => {
        //alert('پرداخت نهایی')
        this.props.history.replace('/checkout/contact-data')
    }
    checkoutCancelHandler = () => {
        this.props.history.goBack();
    }
    componentWillMount() {
        //const query = new URLSearchParams(this.props.location.search);
        //const brands = {};      
        //let price = 0;
        //for (let param of query.entries()) {
        //    if (param[0] === 'price') {
        //        price = param[1]
        //    } else {
        //        brands[[param[0]]] = +param[1]
        //    }
        //}
        //this.setState({ brands: brands,totalPrice:price })
    }
    render() {
        return (
            <div>
                <CheckoutSummary brands={this.props.brds}
                    checkoutFinal={this.checkoutFinalHandler}
                    checkoutCancel={this.checkoutCancelHandler} />
                <Route path={this.props.match.path + '/contact-data'}
                    component={ContactData}/>
            </div>
            )
    }

}
const mapStateToProps = state => {
    return {
        brds: state.orderBuilder.brands
    };
}
export default connect(mapStateToProps)(Checkout);