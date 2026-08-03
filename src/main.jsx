import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import { RouterProvider } from 'react-router-dom'
import Register from './components/Register.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import { LogIn } from 'lucide-react'
import Login from './components/Login.jsx'
import LoginPage from './pages/LoginPage.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import AuthLayout from './components/AuthLayout.jsx'
import DashBoardPage from './pages/DashBoardPage.jsx'
import { ToastContainer } from 'react-toastify'
import ReportFormPage from './pages/ReportFormPage.jsx'
import CreateCategoryPage from './pages/CreateCategoryPage.jsx'
import ReportPage from './pages/ReportPage.jsx'
let router=createBrowserRouter(
  [
    {
      path:"/",
      element:<App/>,
      children:[
        {
          path:'/',
          element: <HomePage/>
        },
        {
          path:"/register",
          element:(<AuthLayout authentication={false}><RegisterPage/></AuthLayout>)
        },
        {
          path:"/login",
          element:(<AuthLayout authentication={false}><LoginPage/></AuthLayout>)
        },{
          path:"/dashboard",
          element:(
            <AuthLayout authentication={true}>
              <DashBoardPage/>
            </AuthLayout>
          )
        },
        {
          path:"/create-report",
          element:(<AuthLayout authentication={true}><ReportFormPage/></AuthLayout>)
        },
        {
          path:"/create-category",
          element:(<AuthLayout>
                        <CreateCategoryPage/>
                  </AuthLayout>)
        },
        {
          path:"/edit-report/:id",
          element:(<AuthLayout>
                <ReportFormPage/> 
          </AuthLayout>)
        }
        ,
        {
                  
          path:"/report/:id",
          element:(<AuthLayout>
                <ReportPage/> 
          </AuthLayout>)
        }
        
      ]
    }
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <RouterProvider router={router}/>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
    />
    </Provider>
  </StrictMode>,
)
