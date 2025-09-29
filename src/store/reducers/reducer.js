import * as actionTypes from '../actions/actionTypes'
import { updateObject } from '../utiliy'

const initialState = {
    brands: {
        printer: 0,
        copy: 0,
        stationary: 0
    },
    totalPrice:0
}
const BRAND_PRICES = {
    printer: 700000,
    copy: 1000000,
    stationary: 200000
}
const addBrand = (state, action) => {
    const updateBrand = {
        [action.brandName]:state.brands[action.brandName] + 1
    }
    const updatedBrands = updateObject(state.brands, updateBrand)
    const updatedState = {
        brands: updatedBrands,
        totalPrice: state.totalPrice + BRAND_PRICES[action.brandName]
    }
    return updateObject(state, updatedState)
}
const removeBrand = (state, action) => {
    const updateBrand = {
        [action.brandName]: state.brands[action.brandName] - 1
    }
    const updatedBrands = updateObject(state.brands, updateBrand)
    const updatedState = {
        brands: updatedBrands,
        totalPrice: state.totalPrice - BRAND_PRICES[action.brandName]
    }
    return updateObject(state, updatedState)
}
const reducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.ADD_BRAND:
            return addBrand(state,action)
        case actionTypes.REMOVE_BRAND:
            return removeBrand(state, action)
        default: return state
    }
}
export default reducer;