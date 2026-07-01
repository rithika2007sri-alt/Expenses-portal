import React, { useState } from "react";

function App() {

  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("Food");

  const addTransaction = () => {
    if(amount === "") return;

    const newData = {
      id: Date.now(),
      amount: Number(amount),
      type,
      category
    };

    setTransactions([...transactions, newData]);
    setAmount("");
  };


  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter(item => item.id !== id)
    );
  };


  const income = transactions
    .filter(item => item.type==="Income")
    .reduce((sum,item)=>sum+item.amount,0);


  const expense = transactions
    .filter(item => item.type==="Expense")
    .reduce((sum,item)=>sum+item.amount,0);


  const balance = income - expense;


  const categoryData = {};

  transactions.forEach(item=>{
    categoryData[item.category] =
    (categoryData[item.category] || 0) + item.amount;
  });


  return(

    <div style={styles.main}>

      <h1>💰 Expense Analytics Dashboard</h1>


      <div style={styles.cards}>

        <div style={styles.card}>
          <h3>Income</h3>
          <p>₹ {income}</p>
        </div>


        <div style={styles.card}>
          <h3>Expense</h3>
          <p>₹ {expense}</p>
        </div>


        <div style={styles.card}>
          <h3>Balance</h3>
          <p>₹ {balance}</p>
        </div>

      </div>



      <div style={styles.form}>

        <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e)=>setAmount(e.target.value)}
        />


        <select onChange={(e)=>setType(e.target.value)}>
          <option>Expense</option>
          <option>Income</option>
        </select>


        <select onChange={(e)=>setCategory(e.target.value)}>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Salary</option>
          <option>Bills</option>
        </select>


        <button onClick={addTransaction}>
          Add
        </button>

      </div>



      <h2>Transaction History</h2>


      {
        transactions.map(item=>(

          <div style={styles.item} key={item.id}>

            <span>
              {item.category}
              <br/>
              ₹{item.amount}
              ({item.type})
            </span>


            <button 
            onClick={()=>deleteTransaction(item.id)}>
              Delete
            </button>

          </div>

        ))
      }



      <h2>Category Wise Tracking</h2>


      {
        Object.keys(categoryData).map(key=>(

          <div style={styles.category} key={key}>

            {key} :
            ₹ {categoryData[key]}

          </div>

        ))
      }


    </div>

  );
}



const styles={

main:{
 width:"600px",
 margin:"auto",
 padding:"20px",
 background:"#f5f5f5",
 borderRadius:"15px",
 fontFamily:"Arial"
},


cards:{
 display:"flex",
 gap:"15px"
},


card:{
 flex:1,
 background:"white",
 padding:"15px",
 borderRadius:"10px",
 textAlign:"center",
 boxShadow:"0 0 10px #ccc"
},


form:{
 marginTop:"20px"
},


input:{
 padding:"10px"
},


item:{
 background:"white",
 margin:"10px 0",
 padding:"15px",
 display:"flex",
 justifyContent:"space-between",
 borderRadius:"8px"
},


category:{
 background:"#ddd",
 padding:"10px",
 margin:"5px",
 borderRadius:"5px"
}

}


export default App;