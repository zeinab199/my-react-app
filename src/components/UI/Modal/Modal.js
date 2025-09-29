import React, {Component} from 'react'
import classes from './Modal.module.css'
import Backdrop from '../Backdrop/Backdrop'
import Wrapper from '../../../hoc/Wrapper/Wrapper'
      
class Modal extends Component {
    shouldComponentUpdate(nextProps, nextState) {
        //if (nextProps.show != this.props.show) {
        //    return true
        //}
        return (nextProps.show != this.props.show || nextProps.children != this.props.children)
    }

    componentWillUpdate() {
        console.log('[Modal Component] will update')
    }

    render() {
        return (
            <Wrapper>
                <Backdrop show={this.props.show} clicked={this.props.modalClosed} />
                <div className={classes.Modal} style={{
                    transform:this.props.show ? 'translateY(0)' : 'translateY(-10vh)',
                    opacity:this.props.show ? '1' : '0',
                    zIndex:this.props.show ? '999' : '-100'
                }}>
                    {this.props.children}
                </div>
            </Wrapper>
            )
    }
}
export default Modal;
