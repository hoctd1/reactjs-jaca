import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'
import authApi from 'src/api/authApi'
import { useDispatch } from 'react-redux'
import { buildMenuTree } from 'src/utils/MenuService'

const Login = () => {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()

  const handleLogin = async () => {
    try {
      console.log('Đang gửi yêu cầu đăng nhập với:', { userName, password })
      const res = await authApi.login({ userName, password })
      console.log(res, 'rét')
      if (res.status === 200 && res.data?.accessToken) {
        // SUCCESS
        localStorage.setItem('token', res.data.accessToken)
        const mappedMenus = buildMenuTree(res.data.menus)
        dispatch({
          type: 'set',
          menus: mappedMenus,
        })

        localStorage.setItem('menus', JSON.stringify(mappedMenus))
        // navigate dashboard
        window.location.href = '/#/dashboard'
      } else {
        // FAIL (trường hợp backend trả 200 nhưng sai logic)
        alert('Sai tài khoản hoặc mật khẩuuuuuu')
      }
      // localStorage.setItem('token', res.data.token)
      // window.location.href = '/dashboard'
    } catch (err) {
      alert('Sai tài khoản hoặc mật khẩu')
    }
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm>
                    <h1>Login</h1>
                    <p className="text-body-secondary">Sign In to your account</p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="userName"
                        autoComplete="userName"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol xs={6}>
                        <CButton
                          type="button"
                          color="primary"
                          className="px-4"
                          onClick={handleLogin}
                        >
                          Login
                        </CButton>
                      </CCol>
                      <CCol xs={6} className="text-right">
                        <CButton color="link" className="px-0">
                          Forgot password?
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard className="text-white bg-primary py-5" style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <div>
                    <h2>Sign up</h2>
                    <p> Đăng nhập siêu ứng dụng CMV by Hoctd bằng ReactJS tại đây.</p>
                    <Link to="/register">
                      <CButton color="primary" className="mt-3" active tabIndex={-1}>
                        Register Now!
                      </CButton>
                    </Link>
                  </div>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
