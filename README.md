# FinTrack

**Course:** Electronic Business Development (BINF 503) · Winter 2026
**Instructor:** Dr. Nourhan Hamdi
**Teaching Assistants:** Mr. Nour Gaser, Mr. Omar Alaa, Ms. Mariam Khalid, Mr. Younes Zied, Mr. Mahmoud Hani

## 1. Team

| Name | Student ID | Tutorial group | GitHub username |
|---|---|---|---|
| Abdelrahman Hemeda | 16002772 | T1 | abdelrahmankhaledhemeda-jpg |
| Omar Mohammed | 16003921 | T9 | [Omar's GitHub username] |
| Omar Ayman | 13001076 | T1 | omaraymanngit |
| Mohamed Ramez | 13006969 | T1 | mohamedramez2005-ship-it |
| [Member 5 Name] | [ID] | [T#] | [username] |
| [Member 6 Name] | [ID] | [T#] | [username] |

## 2. The idea

FinTrack is a personal finance and budget management web application designed for university students and young professionals. It solves the problem of losing track of daily spending, recurring bills, and savings targets by bringing transactions, monthly category budgets, savings goals, and bill tracking into one simple dashboard.

## 3. Features

### 3.1 The full product

- User registration, login, and profile management
- Daily income and expense transaction logging with search and filtering
- Monthly spending budgets per category with overspending alerts
- Savings goals with progress tracking and contribution history
- Recurring bill reminders and payment status tracking
- Custom spending and income categories
- Monthly financial summary charts and CSV export
- Bank account syncing and multi-currency conversion

### 3.2 The use cases we will build

| # | Use case | What the user does | What they see | What is stored |
|---|---|---|---|---|
| 1 | Registration and login | Registers with name, email and password; logs in with email and password | Their home page and dashboard, with their name in the header | A User, with the password hashed |
| 2 | Manage transactions | Creates, edits, or deletes an income or expense transaction (title, amount, type, category, date) | Updated list of transactions and recalculated balance | A Transaction document linked to the user |
| 3 | Manage monthly budgets | Creates, updates, or deletes a monthly spending limit for a category | Updated list of category budgets and their limits | A Budget document linked to the user |
| 4 | Track savings goals | Creates a savings goal, adds a contribution to update saved amount, or deletes a goal | Updated goal cards showing current saved amount vs. target | A SavingsGoal document linked to the user |
| 5 | Manage recurring bills | Adds a recurring bill, toggles its status between paid and unpaid, or deletes it | Updated list of upcoming and paid bills | A Bill document linked to the user |
| 6 | Manage custom categories | Creates, renames, or deletes a custom transaction category | Updated list of available categories | A Category document linked to the user |

## 4. Who owns what

| Member | Use case |
|---|---|
| Abdelrahman Hemeda | 1. Registration and login |
| Omar Mohammed | 2. Manage transactions |
| Omar Ayman | 3. Manage monthly budgets |
| Mohamed Ramez | 4. Track savings goals |
| [Member 5 Name] | 5. Manage recurring bills |
| [Member 6 Name] | 6. Manage custom categories |

## 5. Data model

### User

```js
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // stored hashed, never as plain text
});