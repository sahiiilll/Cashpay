import { firebaseConfig } from './firebase-config.example.js';
// Firebase imports can be enabled when Firebase is installed/loaded.
// This starter intentionally does not contain real credentials.
//
// Recommended production flow:
// 1. Firebase Authentication: Email/Password + Email Link or Phone OTP.
// 2. Firestore: users, campaigns, transactions.
// 3. Security Rules: users can access only their own records.
// 4. Admin authorization: custom claim (admin=true), never a client-side flag.
//
// Demo UI state:
const loginForm=document.querySelector('#loginForm');
const msg=document.querySelector('#authMsg');
const dashboard=document.querySelector('#dashboard');
const admin=document.querySelector('#admin');
const logout=document.querySelector('#logoutBtn');
loginForm.addEventListener('submit',e=>{
 e.preventDefault();
 msg.textContent='Firebase authentication is not connected yet. Add your Firebase config and enable Auth.';
});
logout.addEventListener('click',()=>{dashboard.classList.add('hidden');admin.classList.add('hidden');logout.classList.add('hidden');});
document.querySelector('#campaignForm').addEventListener('submit',e=>{
 e.preventDefault();
 const name=document.querySelector('#campaignName').value.trim();
 const budget=document.querySelector('#campaignBudget').value;
 const li=document.createElement('li'); li.textContent=`${name} — ₹${budget} — Pending`;
 document.querySelector('#campaignList').appendChild(li); e.target.reset();
});