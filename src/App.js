import React, {Component} from 'react'
import './App.css';
import Layout from './hoc/Layout/Layout'
import OrderBuilder from './containers/OrderBuilder/OrderBuilder'
import Checkout from './containers/Checkout/Checkout'
import Auth from './containers/Auth/Auth'
import { Route, Switch } from 'react-router-dom'
import Logout from './containers/Auth/Logout/Logout'

class App extends Component {  
    render() {
        return (
            <div className="App">
                <Layout>
                    <Switch>
                        <Route path="/checkout" component={Checkout} />
                        <Route path="/authentication" component={Auth} />
                        <Route path="/logout" component={Logout} />
                        <Route path="/" exact component={OrderBuilder} />
                    </Switch>
        
                </Layout>
            </div>
        );
    }
}

export default App;
