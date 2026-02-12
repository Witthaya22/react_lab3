import React,{ useState } from 'react'
import MyRoute from './components/MyRoute'
import Modal from 'react-modal'
import EmployeeList from './components/EmployeeList'
import "./Modal.css"
import employees from './assets/employees'
Modal.setAppElement('#root');

import './App.css'

function App() {
  const [data] = useState(employees);
  const [Open, setOpen] = useState(false);
  const openModal = () => {
    setOpen(true);
  };
  const closeModal = () => {
    setOpen(false);
  }

  return (
    <>
      <h1>My Route</h1>
      <button onClick={openModal}>Open Model</button>
      
      <Modal
        isOpen={Open}
        onRequestClose={closeModal}
        contentLabel="Example Modal"
        className="Modal"
        overlayClassName="Overlay"
      >
        <h2>Hello Modal!!!</h2>
        <label htmlFor="id">รหัสพนักงาน:</label>
          <input type="text" id="id" placeholder="ID" /><br />
          <label htmlFor="name">ชื่อพนักงาน:</label>
          <input type="text" id="name" placeholder="Name" /><br />
          <label htmlFor="age">อายุ:</label>
          <input type="text" id="email" placeholder="Email" /><br />
          <label htmlFor="position">ตำแหน่ง:</label>
          <input type="text" id="phone" placeholder="Phone" /><br />
        <button onClick={closeModal}>Close Modal</button>
      </Modal>
      <MyRoute />
      <EmployeeList employees={data} openModal={ openModal }/>
    </>
  )
}

export default App
