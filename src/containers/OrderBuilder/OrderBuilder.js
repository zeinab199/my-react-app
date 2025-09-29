import React, { Component } from 'react'
import {connect} from 'react-redux'
import Wrapper from '../../hoc/Wrapper/Wrapper'
import Order from '../../components/Order/Order'
import OrderControls from '../../components/Order/OrderControls/OrderControls'
import Modal from '../../components/UI/Modal/Modal'
import OrderSummary from '../../components/OrderSummary/OrderSummary'
import axios from '../../axios-orders'
import Spinner from '../../components/UI/Spinner/Spinner'
import withErrorrHandler from '../../hoc/withErrorHandler/withErrorHandler'
import * as orderBuilderAction from '../../store/actions/index'


class OrderBuilder extends Component {
    constructor(props) {
        super(props);
        this.state = {
            purchasing: false,
            loading: false,
        }
    }
    updatePurchaseState(brands) {
        const sum = Object.keys(brands)
            .map(bkey => {
                return brands[bkey]
            })
            .reduce((sum, el) => {
                return sum + el;
            }, 0);
        return sum > 0
    }
    purchaseHandler = (isOpen) => {
        if (isOpen) {
            if (this.props.isAuthenticated) {
                this.setState({ purchasing: true })
            } else {
                this.props.history.push('/authentication')
            }
        } else {
            this.setState({ purchasing: false })
        }
    }
   
    //addBrand = (type) => {
    //    const oldCount = this.state.brands[type];
    //    const updatedCount = oldCount + 1;
    //    const updatedBrands = {
    //        ...this.state.brands
    //    }
    //    updatedBrands[type] = updatedCount;
    //    const priceAddition = BRAND_PRICES[type];
    //    const oldPrice = this.state.totalPrice;
    //    const newPrice = oldPrice + priceAddition;
    //    this.setState({ totalPrice: newPrice, brands: updatedBrands })
    //    this.updatePurchaseState(updatedBrands)
    //}
    //removeBrand = (type) => {
    //    const oldCount = this.state.brands[type];
    //    if (oldCount <= 0) {
    //        return;
    //    }
    //    const updatedCount = oldCount - 1;
    //    const updatedBrands = {
    //        ...this.state.brands
    //    }
    //    updatedBrands[type] = updatedCount;
    //    const priceAddition = BRAND_PRICES[type];
    //    const oldPrice = this.state.totalPrice;
    //    const newPrice = oldPrice - priceAddition;
    //    this.setState({ totalPrice: newPrice, brands: updatedBrands })
    //    this.updatePurchaseState(updatedBrands)
    //}
    purchaseContinue = () => {
        alert('آیا میخواهید ادامه دهید؟')
    }  
    purchaseCheckout = () => {
        // alert('پرداخت نهایی')               
       // this.props.history.push('/checkout')
        // const queryParams = [];
        //for (let i in this.state.brands) {
        //    //printer=2
        //    queryParams.push(encodeURIComponent(i) + '=' + encodeURIComponent(this.state.brands[i]));
        //}
        //queryParams.push('price=' + this.state.totalPrice)
        //const queryString = queryParams.join('&')
        //this.props.history.push({
        //    pathname: '/checkout',
        //    search: '?' + queryString
        //})
        this.props.history.push('/checkout')
    }
    //componentDidMount() {
    //    console.log(this.props);
    //    axios.get('posts')
    //        .then(response => {
    //            //this.setState({brands:response.data})
    //        })
    //}
    render() {
        const disableInfo = {
            ...this.props.brds
        }
        for (let key in disableInfo) {
            //if (disableInfo[key]<=0) {
            //    disableInfo[key]=true
            //}
            disableInfo[key] = disableInfo[key] <= 0;
        }
        //printer:true,copy:0
        let orderSummary = null;       
       
        let order = <Spinner />
        if (this.props.brds) {
            order = (
                <Wrapper>
                    <Order brands={this.props.brds} />
                    <OrderControls brandAdded={this.props.onBrandAdded}
                        brandRemoved={this.props.onBrandRemoved}
                        disabled={disableInfo}
                        price={this.props.price}
                        ordered={() => this.purchaseHandler(true)}
                        isAuth={this.props.isAuthenticated}
                        purchasable={this.updatePurchaseState(this.props.brds)} />
                </Wrapper>
            )
            orderSummary = <OrderSummary
                purchaseContinue={this.purchaseContinue}
                purchaseCheckout={this.purchaseCheckout}
                brands={this.props.brds} />
        }  
        if (this.state.loading) {
            orderSummary = <Spinner />
        }

        return (
            <Wrapper>
                <Modal show={this.state.purchasing} modalClosed={() => this.purchaseHandler(false)}>
                    {orderSummary}
                </Modal>
                {order}
            </Wrapper>
        )       
    }
}
const mapStateToProps = state => {
    return {
        brds: state.orderBuilder.brands,
        price: state.orderBuilder.totalPrice,
        isAuthenticated: state.auth.token !== null

    };
}

const mapDispatchToProps = dispatch => {
    return {
        onBrandAdded: (brdName) => dispatch(orderBuilderAction.addBrand(brdName)),
        onBrandRemoved: (brdName) => dispatch(orderBuilderAction.removeBrand(brdName)),
    }
}
export default connect(mapStateToProps, mapDispatchToProps)(withErrorrHandler(OrderBuilder, axios));