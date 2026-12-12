

// const memberaaye=[]

// const { createElement } = require("react");

const addMemberForm = document.querySelector(`#add-member-form`)

const memberullist = document.querySelector(`#members-list`)

const MemberNameTnput = document.querySelector(` #member-name-input`)

const AVATAR_COLORS = ['#2F6B4F', '#1D4ED8', '#9D5C63', '#B45309', '#0F766E', '#6D28D9'];


const MEMBERS_LOCALSTORAGE_KEY = `members`
function getitem(key) {
    return JSON.parse(localStorage.getItem(key)) || []
}

function setitem(key, item) {
    localStorage.setItem(key, JSON.stringify(item))
}

function updateMemberCount() {
    const membersCountEl = document.querySelector('#members-count')

    const memberaaye = getitem(MEMBERS_LOCALSTORAGE_KEY)
    membersCountEl.textContent = `${memberaaye.length} members`
}

const memberErrorMsg = document.querySelector(`#member-error-msg`)

function ShowErrorMessage(mes) {
    memberErrorMsg.textContent = mes
    memberErrorMsg.classList.remove(`hidden`)
}
function clearErrorMessage() {

    memberErrorMsg.textContent = ``
    memberErrorMsg.classList.add(`hidden`)
}
addMemberForm.addEventListener(`submit`, (e) => {
    let memberaaye = getitem(MEMBERS_LOCALSTORAGE_KEY)
    e.preventDefault()

    let MemberInput = MemberNameTnput.value.trim()

    if (MemberInput === ``) {
        ShowErrorMessage('Please enter your name.')
        return
    } else if (memberaaye.some((m) => m.name.toLowerCase() === MemberInput.toLowerCase())) {
        ShowErrorMessage('This member is already added.')
        // console.log(ShowErrorMessage());
        return

    }
    clearErrorMessage()
    // console.log(MemberInput);


    console.log(memberaaye)
    setitem(MEMBERS_LOCALSTORAGE_KEY, [...memberaaye, { name: MemberInput, id: `mem_${Date.now()}` }])

    MemberNameTnput.value = ``
    abc()
    updateMemberCount()
})


function abc() {
    // document.querySelector(`#members-count`).textContent=`${memberaaye.length}member`
    let memberaaye = getitem(MEMBERS_LOCALSTORAGE_KEY)
    ToggleAddMEssage()
    memberullist.innerHTML = ``
    updateMemberCount()
    samenameoption()
    renderBalances()
    renderSplitCheckboxes()

    if (!memberaaye.length) {
        document.querySelector(`#members-empty`).classList.remove(`hidden`)

        memberullist.classList.add(`hidden`)
    } else {
        document.querySelector(`#members-empty`).classList.add(`hidden`)

        memberullist.classList.remove(`hidden`)
    }
    // ye member aaye ek arrye hai jismmai hum for each ka use karege .ul or li baale cheez banane k liye.
    memberaaye.forEach(({ name, id }, index) => {
        const circleColor = AVATAR_COLORS[index % AVATAR_COLORS.length];
        let li = document.createElement(`li`)
        li.className = `flex items-center justify-between py-2.5 px-1 hover:bg-slate-100/50 transition-colors gap-2`
        li.innerHTML = `
        <div class="flex items-center gap-3 min-w-0 flex-1">
     <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-medium text-white shrink-0 select-none" style="background-color: ${circleColor};">
         ${name[0].toUpperCase()}
      </span>
     <span class="font-sans text-sm font-medium text-ledger-ink truncate break-words">${name}</span>
    </div>
      <button type="button" class="remove-member-btn text-ledger-muted hover:text-ledger-rust p-2 rounded-sm transition-colors cursor-pointer shrink-0 ml-2 min-w-[36px] min-h-[36px] flex items-center justify-center" data-id="${id} "title="Remove ram" aria-label="Remove ram">
     <svg class="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
     <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
       </svg>
    </button>
       `
        memberullist.append(li)
    });

}

memberullist.addEventListener('click', (e) => {
    console.log('Clicked:', e.target)
    const removeMember = e.target.closest('.remove-member-btn')
    console.log('Button:', removeMember)
    if (removeMember) {
        const id = removeMember.dataset.id.trim()
        console.log('ID:', id)
        let memberaaye = getitem(MEMBERS_LOCALSTORAGE_KEY).filter(({ id: memid }) => String(memid) !== String(id))
        console.log('After filter:', memberaaye)
        setitem(MEMBERS_LOCALSTORAGE_KEY, memberaaye)
        abc()
        updateMemberCount()
    }
})


const sectionAddExpense = document.querySelector('#section-add-expense')

const addExpenseContent = document.querySelector('#add-expense-content')
const expenseMembersWarning = document.querySelector('#expense-members-warning')

const addExpenseForm = document.querySelector('#add-expense-form')

function ToggleAddMEssage() {
    const memberaaye = getitem(MEMBERS_LOCALSTORAGE_KEY)
    if (memberaaye.length >= 2) {
        expenseMembersWarning.classList.add(`hidden`)
        addExpenseForm.classList.remove(`hidden`)
    } else {
        expenseMembersWarning.classList.remove(`hidden`)
        addExpenseForm.classList.add(`hidden`)
    }
}

const expenseTitleInput = document.querySelector('#expense-title-input')

const expenseAmountInput = document.querySelector('#expense-amount-input')
const expenseValidationHint = document.querySelector('#expense-validation-hint')
const addExpenseBtn = document.querySelector('#add-expense-btn')

// function AddExpenseValid() {
//     const Titledikhe = expenseTitleInput.value.trim() !== ``

//     const amount = parseFloat(expenseAmountInput.value)
// const checkedCount = splitMembersContainer.querySelectorAll('input[type="checkbox"]:checked').length

// const hasEnoughMembers = checkedCount >= 2

//     const isvalidAmount = !isNaN(amount) && amount > 0
//     if (Titledikhe && isvalidAmount &&hasEnoughMembers) {
//         addExpenseBtn.classList.remove(`hidden`)
//         expenseValidationHint.textContent = `Splitting between ${checkedCount} people`
// expenseValidationHint.classList.remove('text-red-600')
// expenseValidationHint.classList.add('text-ledger-muted')
//     } else {
//         addExpenseBtn.classList.add(`hidden`)
//     expenseValidationHint.classList.add('text-red-600')
// expenseValidationHint.classList.remove('text-ledger-muted')
// if (!Titledikhe) {
//     expenseValidationHint.textContent = 'Enter a valid title'
// } else if (!isvalidAmount) {
//     expenseValidationHint.textContent = 'Enter a valid amount'
// } else {
//     expenseValidationHint.textContent = 'Select at least 2 members'
// }
// }
// }
function AddExpenseValid() {
    const Titledikhe = expenseTitleInput.value.trim() !== ''
    const amount = parseFloat(expenseAmountInput.value)
    const isvalidAmount = !isNaN(amount) && amount > 0
    const checkedCount = splitMembersContainer.querySelectorAll('input[type="checkbox"]:checked').length
    const hasEnoughMembers = checkedCount >= 2
    console.log('checkedCount:', checkedCount)
  

    if (Titledikhe && isvalidAmount && hasEnoughMembers) {
        addExpenseBtn.classList.remove('hidden')
        expenseValidationHint.textContent = `Splitting between ${checkedCount} people`
        expenseValidationHint.classList.remove('text-red-600')
        expenseValidationHint.classList.add('text-ledger-muted')
    } else {
        addExpenseBtn.classList.add('hidden')
        expenseValidationHint.classList.add('text-red-600')
        expenseValidationHint.classList.remove('text-ledger-muted')
        if (!Titledikhe) {
            expenseValidationHint.textContent = 'Enter a valid title'
        } else if (!isvalidAmount) {
            expenseValidationHint.textContent = 'Enter a valid amount'
        } else {
            expenseValidationHint.textContent = 'Select at least 2 members'
        }
    }
}
expenseTitleInput.addEventListener(`input`, AddExpenseValid)
expenseAmountInput.addEventListener(`input`, AddExpenseValid)
// AddExpenseValid()

const aexpensePayerSelect = document.querySelector(`#expense-payer-select`)

function samenameoption() {
    const memberaaye = getitem(MEMBERS_LOCALSTORAGE_KEY)
    aexpensePayerSelect.innerHTML = ``
    memberaaye.forEach(({ name, id }) => {
        const option = document.createElement(`option`)
        option.textContent = name
        option.value = id;
        aexpensePayerSelect.append(option)
    })
}

const splitMembersContainer = document.querySelector('#split-members-container')
const splitSelectAllBtn = document.querySelector('#split-select-all-btn')
const splitClearAllBtn = document.querySelector('#split-clear-all-btn')
splitMembersContainer.addEventListener('change', AddExpenseValid)

function renderSplitCheckboxes() {
    const memberaaye = getitem(MEMBERS_LOCALSTORAGE_KEY)
    splitMembersContainer.innerHTML = ''
    memberaaye.forEach(({ name, id }) => {
        const label = document.createElement('label')
        label.className = 'flex items-center gap-2.5 text-xs font-sans text-ledger-ink cursor-pointer hover:bg-slate-100/60 px-2 py-2 rounded-sm select-none border border-transparent hover:border-ledger-border transition-colors min-h-[36px]'
        label.innerHTML = `
            <input type="checkbox" value="${id}" checked class="w-4 h-4 accent-ledger-forest rounded-sm cursor-pointer">
            <span class="truncate">${name}</span>
        `
        splitMembersContainer.append(label)
    })
}

splitSelectAllBtn.addEventListener('click', () => {
    const checkboxes = splitMembersContainer.querySelectorAll('input[type="checkbox"]')
    checkboxes.forEach((cb) => {
        cb.checked = true

    })
    AddExpenseValid()
})

splitClearAllBtn.addEventListener('click', () => {
    const checkboxes = splitMembersContainer.querySelectorAll('input[type="checkbox"]')
    checkboxes.forEach((cb) => {
        cb.checked = false
    })
    AddExpenseValid()
})
const EXPENSES_LOCALSTORAGE_KEY = 'expenses'

addExpenseForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const title = expenseTitleInput.value.trim()
    const amount = parseFloat(expenseAmountInput.value)
    const paidBy = aexpensePayerSelect.value
    const splitBetween = Array.from(
        splitMembersContainer.querySelectorAll('input[type="checkbox"]:checked')
    ).map((cb) => cb.value)

    const expenses = getitem(EXPENSES_LOCALSTORAGE_KEY)
    const updatedExpenses = [
        ...expenses,
        {
            id: `exp_${Date.now()}`,
            title,
            amount,
            paidBy,
            splitBetween
        }
    ]

    setitem(EXPENSES_LOCALSTORAGE_KEY, updatedExpenses)
    console.log(updatedExpenses)

    expenseTitleInput.value = ''
    expenseAmountInput.value = ''
    AddExpenseValid()
    Expenses()
})

const expensesList=document.getElementById(`expenses-list`)
const expensesEmpty=document.getElementById(`expenses-empty`)
const expensesCount=document.getElementById(`expenses-count`)

function Expenses() {
    const expenses = getitem(EXPENSES_LOCALSTORAGE_KEY)
    const members = getitem(MEMBERS_LOCALSTORAGE_KEY)
    expensesList.innerHTML = ''
    expensesCount.textContent = `${expenses.length} expenses`
renderBalances()
    if (!expenses.length) {
        expensesEmpty.classList.remove('hidden')
        expensesList.classList.add('hidden')
        return
    } else {
        expensesEmpty.classList.add('hidden')
        expensesList.classList.remove('hidden')
    }

    const getMemberName = (id) => members.find((m) => String(m.id) === String(id))?.name || 'Unknown'

    expenses.forEach(({ id, title, amount, paidBy, splitBetween }) => {
        const perPerson = (amount / splitBetween.length).toFixed(2)
        const payerName = getMemberName(paidBy)
        const splitNames = splitBetween.map(getMemberName).join(', ')

        const li = document.createElement('li')
        li.className = 'py-3 px-1 hover:bg-slate-100/50 transition-colors'
        li.innerHTML = `
            <div class="flex items-start justify-between gap-3">
                <div class="min-w-0 flex-1">
                    <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span class="font-sans text-sm font-medium text-ledger-ink truncate">${title}</span>
                        <div class="font-mono text-sm text-ledger-ink shrink-0">
                            ₹${amount.toFixed(2)} <span class="text-xs text-ledger-muted">(₹${perPerson} / person)</span>
                        </div>
                    </div>
                    <p class="font-sans text-xs text-ledger-muted mt-1">
                        Paid by <span class="text-ledger-ink">${payerName}</span> · Split between: ${splitNames}
                    </p>
                </div>
                <button type="button" class="remove-expense-btn text-ledger-muted hover:text-ledger-rust p-1.5 rounded-sm transition-colors cursor-pointer shrink-0" data-id="${id}" title="Delete expense">
                    <svg class="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
        `
        expensesList.append(li)
    })
}
expensesList.addEventListener('click', (e) => {
    const removeExpenseBtn = e.target.closest('.remove-expense-btn')
    if (removeExpenseBtn) {
        const id = removeExpenseBtn.dataset.id.trim()
        const updatedExpenses = getitem(EXPENSES_LOCALSTORAGE_KEY).filter(
            ({ id: expId }) => String(expId) !== String(id)
        )
        setitem(EXPENSES_LOCALSTORAGE_KEY, updatedExpenses)
        Expenses()
    }
})
const balancesList = document.getElementById('balances-list')
const balancesEmpty = document.getElementById('balances-empty')

function renderBalances() {
    const members = getitem(MEMBERS_LOCALSTORAGE_KEY)
    const expenses = getitem(EXPENSES_LOCALSTORAGE_KEY)
    balancesList.innerHTML = ''

    if (!members.length) {
        balancesEmpty.classList.remove('hidden')
        balancesList.classList.add('hidden')
        return
    } else {
        balancesEmpty.classList.add('hidden')
        balancesList.classList.remove('hidden')
    }

    const balances = {}
    members.forEach(({ id }) => {
        balances[id] = 0
    })

    expenses.forEach(({ amount, paidBy, splitBetween }) => {
        if (!splitBetween.length) return
        const perPerson = amount / splitBetween.length
        if (balances[paidBy] !== undefined) {
            balances[paidBy] += amount
        }
        splitBetween.forEach((memberId) => {
            if (balances[memberId] !== undefined) {
                balances[memberId] -= perPerson
            }
        })
    })

    members.forEach(({ id, name }, index) => {
        const balance = balances[id] || 0
        const circleColor = AVATAR_COLORS[index % AVATAR_COLORS.length]

        let statusHtml = `<span class="text-ledger-muted">settled up</span>`
        if (balance > 0.01) {
            statusHtml = `<span class="text-ledger-forest">gets back ₹${balance.toFixed(2)}</span>`
        } else if (balance < -0.01) {
            statusHtml = `<span class="text-ledger-rust">owes ₹${Math.abs(balance).toFixed(2)}</span>`
        }

        const li = document.createElement('li')
        li.className = 'flex items-center justify-between py-2.5 px-1 hover:bg-slate-100/50 transition-colors gap-3'
        li.innerHTML = `
            <div class="flex items-center gap-3 min-w-0 flex-1">
                <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-medium text-white shrink-0 select-none" style="background-color: ${circleColor};">
                    ${name[0].toUpperCase()}
                </span>
                <span class="font-sans text-sm font-medium text-ledger-ink truncate break-words">${name}</span>
            </div>
            <div class="font-mono text-sm shrink-0 ml-2 text-right">
                ${statusHtml}
            </div>
        `
        balancesList.append(li)
    })
}
function SaariCall() {
    //  let memberaaye = getitem(MEMBERS_LOCALSTORAGE_KEY)

    abc()

    updateMemberCount()
    AddExpenseValid()
    Expenses()
}
SaariCall()
