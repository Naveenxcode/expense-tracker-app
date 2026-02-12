import React, { useEffect, useState } from 'react';

const ExpenseTracker = () => {
  // Initilize useState using transactions, title, amount, type, showForm and search

  const [openForm, setOpenform] = useState(true)
  const [title, setTitle] = useState()
  const [amount, setAmount] = useState()
  const [type, setType] = useState('income')
  const [history, setHistory] = useState([]) 
  const [search, setSearch] = useState()
  const [searchArr,setSearchArr] = useState([])

  

  //create filteredTransactions
  const filteredTransactions =(value)=>{
      setSearch(value);
      const filter = history.filter(item => item.Title.toLowerCase().includes(value.toLowerCase()))
      if (search){
        setSearchArr(filter)
      }
      if(value === ""){
        setSearchArr([])
      }
      
  }
  
  
  //Calculate balance using totalIncome and totalExpense
  const Total = 
    history.reduce((acc,item) => {
      if (item.Type === "income") {
        acc.totalInocme += Number(item.Amount)
      }
     if(item.Type === "expense") {
        acc.totalExpense += Number(item.Amount)
      }
      return acc
    },
      { totalInocme : 0, totalExpense : 0}
    )
   



  useEffect(() => {
    console.log(history, Total, searchArr)
  },[searchArr] )


  const handleAddTransaction = () => {
    // complete logic to create a new transaction object
    if (title.trim() === "" || amount.trim() === "") {
      alert("Please fill in all fields");
      return;
    }
    setHistory((prev) => ([
      ...prev, {
        id: Date.now(),
        Title: title.trim(),
        Amount: amount.trim(),
        Type: type.trim()

      }
    ]))

    console.log(type)

    // update the state and reset form fields
    setOpenform(prev => !prev)
    setTitle("")
    setAmount("")
    //if 
    setType("income")

  };

  const handleDelete = (id) => {
    // implement delete logic
    setHistory((prev) => (prev.filter(item => item.id !== id)))
    setSearchArr((prev) => (prev.filter(item => item.id !== id)))
  };

  return (
    <div className="tracker-container">
      <h2>Expense Tracker</h2>

      <div className="header-container">
        <div className="balance">
          <h3 data-testid="balance-amount">Balance: ₹{Number(Total.totalInocme) - Number(Total.totalExpense)}</h3>
        </div>

        <button
          className="toggle-form-button"
          data-testid="toggle-form-button"
          onClick={() => { setOpenform(prev => !prev) }}
        >
          Open Form
        </button>
      </div>

      {openForm && <div className="form">
        <input
          type="text"
          data-testid="title-input"
          placeholder="Title"
          value={title}
          onChange={(e) => { setTitle(e.target.value) }}
        />
        <input
          type="number"
          data-testid="amount-input"
          placeholder="Amount"
          min="0"
          value={amount}
          onChange={(e) => { setAmount(e.target.value) }}
        />
        <select
          data-testid="type-select"
          value={type}
          onChange={(e) => {setType(e.target.value)}}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button data-testid="add-button" onClick={handleAddTransaction}>
          Add Transaction
        </button>
      </div>}

      <div className="summary">
        <div data-testid="income-amount">Income: ₹{Number(Total.totalInocme)}</div>
        <div data-testid="expenses-amount">Expense: ₹{Number(Total.totalExpense)}</div>
      </div>

      <input
        type="text"
        onChange={(e)=>{filteredTransactions(e.target.value)}}
        data-testid="search-input" 
        placeholder="Search..."
        className="search"
      />



      <ul className="transactions">

{/* if searchArr has some value then map through searchArr else map through history */}
        {(searchArr.length >0? 
         searchArr : history  ).map((item) => {
          return (
              <li className={`${item.Type === "income" ? "income" : "expense"}`}><span>{item.Title} : {item.Amount}</span>
              <button onClick={() => { handleDelete(item.id) }}>Remove</button></li>
          )
        }) 
        
      } 

      </ul>
    </div>
  );
};

export default ExpenseTracker;