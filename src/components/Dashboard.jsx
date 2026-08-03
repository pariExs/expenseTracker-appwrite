import {
  Wallet,
  TrendingUp,
  TrendingDown,
  CircleDollarSign,
  SquarePen,
} from "lucide-react";
import reportService from "../appwrite/report";
import { useSelector } from "react-redux";
import { useState,useEffect } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
const user = useSelector((state) => state.auth.userData);

const [reports, setReports] = useState([]);

const setReport = async (userId) => {
    try {
        const response = await reportService.getReports(userId);

        if (response) {
            setReports(response.documents);
        }

    } catch (error) {
        console.log(error);
    }
};

useEffect(() => {
        setReport(user.$id);
}, [user]);



  const budget = 10000;


  const income = reports
    .filter(item => item.type === "CREDIT")
    .reduce((total,item)=> total + Number(item.amount),0);


  const expense = reports
    .filter(item => item.type === "DEBIT")
    .reduce((total,item)=> total +Number( item.amount),0);


  const balance = income - expense;



  return (
    <div className="min-h-screen bg-gray-100 p-8">


      {/* Header */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your budget and track your expenses
        </p>

      </div>



      {/* Cards */}

      <div className="grid gap-6 md:grid-cols-4">


        {/* Budget */}
        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex justify-between">

            <div>
              <p className="text-gray-500">
                Budget
              </p>

              <h2 className="text-3xl font-bold mt-2">
                ${budget}
              </h2>
            </div>


            <div className="bg-blue-100 p-3 rounded-xl">
              <Wallet className="text-blue-600"/>
            </div>

          </div>

        </div>




        {/* Income */}
        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-gray-500">
                Income
              </p>

              <h2 className="text-3xl font-bold mt-2 text-green-600">
                ${income}
              </h2>

            </div>


            <div className="bg-green-100 p-3 rounded-xl">
              <TrendingUp className="text-green-600"/>
            </div>


          </div>

        </div>





        {/* Expense */}
        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-gray-500">
                Expense
              </p>


              <h2 className="text-3xl font-bold mt-2 text-red-600">
                ${expense}
              </h2>

            </div>


            <div className="bg-red-100 p-3 rounded-xl">
              <TrendingDown className="text-red-600"/>
            </div>


          </div>

        </div>





        {/* Total */}
        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-gray-500">
                Total Balance
              </p>


              <h2 className={`text-3xl font-bold mt-2 ${ 
                balance<0 || balance>budget ?'text-red-600':'text-emerald-600'}`}>
                ${balance}
              </h2>

            </div>


            <div className="bg-emerald-100 p-3 rounded-xl">
              <CircleDollarSign className="text-emerald-600"/>
            </div>


          </div>

        </div>


      </div>


        <div className="flex justify-right mt-5">
            <Link to='/create-report' className="px-3 py-2 rounded-md bg-teal-500 text-white font-mono text-sm font-bold">Add Report</Link>
        </div>



      {/* Recent Transactions */}

      <div className="mt-10 bg-white rounded-2xl shadow p-6">


        <h2 className="text-xl font-bold mb-5">
          Recent Transactions
        </h2>


        <div className="space-y-4">


          {
  reports.length > 0 ? (
    reports.map((item) => (
      <Link to={`/report/${item.$id}`}><div
        key={item.$id}
        className="
          flex justify-between items-center
          border-b pb-4
        "
      >

        <div>
          <h3 className="font-semibold">
            {item.title}
          </h3>

          <p className="text-sm text-gray-500">
            {item.type}
          </p>
        </div>


        <p
          className={
            item.type === "CREDIT"
              ? "text-green-600 font-bold"
              : "text-red-600 font-bold"
          }
        >
          {item.type === "CREDIT" ? "+" : "-"}${item.amount}
        </p>
          <Link to={`/edit-report/${item.$id}`}><SquarePen color="blue" /></Link>
      </div>
      </Link>
    ))
  ) : (
    <p>No Reports Found</p>
  )
}



        </div>


      </div>


    </div>
  );
}
