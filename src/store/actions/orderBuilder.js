import * as actionTypes from './actionTypes'

export const addBrand = (name) => {
    return {
        type: actionTypes.ADD_BRAND,
        brandName:name
    }
}
export const removeBrand = (name) => {
    return {
        type: actionTypes.REMOVE_BRAND,
        brandName: name
    }
}