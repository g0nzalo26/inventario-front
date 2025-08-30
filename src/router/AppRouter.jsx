
import { Route, Routes } from 'react-router-dom'
import { PublicRouter } from './PublicRouter'
import { PrivateRouter } from './PrivateRouter'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'
import { HomePage } from '../pages/HomePage'


export const AppRouter = () => {
    return (
        <>
            <Routes>

                <Route path='/login' element={
                    <PublicRouter>
                        <LoginPage />
                    </PublicRouter>
                }
                />

                <Route path='/register' element={
                    <PublicRouter>
                        <RegisterPage />
                    </PublicRouter>
                }
                />

                <Route path='home' element={
                    <PrivateRouter>
                        <HomePage />
                    </PrivateRouter>
                }
                />

            </Routes>
        </>
    )
}
