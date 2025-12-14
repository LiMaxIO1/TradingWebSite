import React from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import {useEffect, useState} from 'react';
import {Menu, Spin} from 'antd';
import axios from "axios";
import CryptocurrencyCard from "./components/CryptocurrencyCard.jsx";

function getItem(label, key, icon, children, type) {
  return {
    key,
    icon,
    children,
    label,
    type,
  };
}


const App = () => {
  const [currencies, SetCurrencies] = useState([])
  const [currencyId, SetCurrencyId] = useState(1)
  const [currencyData, setCurrencyData] = useState(null)

  const fetchCurrencies = () => { // функция get Всех эелементов, вызываем ручку backend
    axios.get("http://127.0.0.1:8000/cryptocurrencies").then(r => {
      const currenciesResponse = r.data
      //console.log('r', r.data)
      const menuItems = [
        getItem('Список криптовалют', 'g1', null, 
          currenciesResponse.map(c => {
            return {label: c.name, key: c.id}
          }), 'group')
      ]
      SetCurrencies(menuItems)
    })
  }

  const fetchCurrency = () => { // функция get Одного элемента, вызываем ручку backend
    axios.get(`http://127.0.0.1:8000/cryptocurrencies/${currencyId}`).then(r => {
      setCurrencyData(r.data)
    })
  }


  useEffect( () => {
    fetchCurrencies() // Вызов написанной функции, Отображения списка всех валют
  }, []);

  useEffect(() => {
    setCurrencyData(null) //Очищаем данные предыдущего элемента при нажатии, чтобы отобразить spinner
    fetchCurrency()
  }, [currencyId]); // Параметр, при изменении которого обновляется табличка


  const onClick = (e) => {
    SetCurrencyId(e.key)
  };
  return (
    <div className = "flex">
      <Menu
      onClick={onClick}
      style={{ width: 256 }}
      defaultSelectedKeys={['1']}
      defaultOpenKeys={['sub1']}
      mode="inline"
      items={currencies}
      className="h-screen overflow-scroll"
      />
      <div className="mx-auto my-auto">
        {currencyData ? <CryptocurrencyCard currency={currencyData}/> : <Spin size="large"/>} {/*Отображаем спиннер если данных нет, нужно для первого запуска особенно*/}
      </div>
    </div>
  );
};
export default App;