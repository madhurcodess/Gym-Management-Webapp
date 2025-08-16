// Sample data storage
        let currentUser = null;
        let currentRole = null;
        
        // Sample members data
        let membersData = [
            {id: 'GYM001', name: 'Rahul Sharma', phone: '9876543210', email: 'rahul@email.com', package: 'Premium Annual', status: 'Active', nextPayment: '15 Sep 2025'},
            {id: 'GYM002', name: 'Priya Patel', phone: '8765432109', email: 'priya@email.com', package: 'Basic Monthly', status: 'Pending', nextPayment: '20 Aug 2025'},
            {id: 'GYM003', name: 'Amit Kumar', phone: '7654321098', email: 'amit@email.com', package: 'Premium Monthly', status: 'Active', nextPayment: '25 Aug 2025'}
        ];

        // Login handlers
        document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;
            
            if (username === 'admin' && password === 'admin123') {
                login('admin', 'admin');
                showDashboard('adminDashboard');
            } else {
                alert('Invalid admin credentials!');
            }
        });

        document.getElementById('memberLoginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const memberID = document.getElementById('memberUsername').value;
            const password = document.getElementById('memberPassword').value;
            
            // Check if member exists
            const member = membersData.find(m => m.id === memberID);
            if (member && password === 'member123') {
                login(memberID, 'member');
                showDashboard('memberDashboard');
            } else {
                alert('Invalid member credentials!');
            }
        });

        document.getElementById('userLoginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const accessCode = document.getElementById('userUsername').value;
            const password = document.getElementById('userPassword').value;
            
            if (accessCode === 'search' && password === 'search123') {
                login('search', 'user');
                showDashboard('userDashboard');
            } else {
                alert('Invalid search credentials!');
            }
        });

        function login(username, role) {
            currentUser = username;
            currentRole = role;
        }

        function logout() {
            currentUser = null;
            currentRole = null;
            document.getElementById('loginSection').style.display = 'flex';
            document.querySelectorAll('.dashboard').forEach(d => d.classList.remove('active'));
            
            // Reset forms
            document.querySelectorAll('form').forEach(form => form.reset());
        }

        function showDashboard(dashboardId) {
            document.getElementById('loginSection').style.display = 'none';
            document.querySelectorAll('.dashboard').forEach(d => d.classList.remove('active'));
            document.getElementById(dashboardId).classList.add('active');
        }

        function showSection(sectionId) {
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            
            document.getElementById(sectionId).classList.add('active');
            event.target.classList.add('active');
        }

        function openModal(modalId) {
            document.getElementById(modalId).style.display = 'block';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // Member management functions
        document.getElementById('addMemberForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const newMember = {
                id: 'GYM' + String(membersData.length + 1).padStart(3, '0'),
                name: document.getElementById('memberName').value,
                phone: document.getElementById('memberPhone').value,
                email: document.getElementById('memberEmail').value,
                package: document.getElementById('memberPackage').value,
                status: 'Active',
                nextPayment: '30 Sep 2025'
            };
            
            membersData.push(newMember);
            updateMembersTable();
            updateStats();
            closeModal('addMemberModal');
            alert('Member added successfully!');
            this.reset();
        });

        function updateMembersTable() {
            const tbody = document.getElementById('membersTable');
            tbody.innerHTML = '';
            
            membersData.forEach(member => {
                const row = tbody.insertRow();
                row.innerHTML = `
                    <td>${member.id}</td>
                    <td>${member.name}</td>
                    <td>${member.package}</td>
                    <td><span style="color: ${member.status === 'Active' ? '#4caf50' : '#ff9800'};">${member.status}</span></td>
                    <td>${member.nextPayment}</td>
                    <td>
                        <button onclick="editMember('${member.id}')" style="background: #2196f3; color: white; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 5px;">Edit</button>
                        <button onclick="deleteMember('${member.id}')" style="background: #f44336; color: white; border: none; padding: 5px 10px; border-radius: 4px;">Delete</button>
                    </td>
                `;
            });
        }

        function updateStats() {
            document.getElementById('totalMembers').textContent = membersData.length;
            document.getElementById('activeMembers').textContent = membersData.filter(m => m.status === 'Active').length;
        }

        function editMember(memberID) {
            alert(`Edit functionality for member ${memberID} would be implemented here.`);
        }

        function deleteMember(memberID) {
            if (confirm(`Are you sure you want to delete member ${memberID}?`)) {
                membersData = membersData.filter(m => m.id !== memberID);
                updateMembersTable();
                updateStats();
                alert('Member deleted successfully!');
            }
        }

        // Search functionality
        function searchRecords() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const results = membersData.filter(member => 
                member.id.toLowerCase().includes(searchTerm) ||
                member.name.toLowerCase().includes(searchTerm) ||
                member.phone.includes(searchTerm)
            );
            
            const tbody = document.getElementById('searchResultsTable');
            tbody.innerHTML = '';
            
            if (results.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #999;">No results found</td></tr>';
            } else {
                results.forEach(member => {
                    const row = tbody.insertRow();
                    row.innerHTML = `
                        <td>${member.id}</td>
                        <td>${member.name}</td>
                        <td>${member.phone}</td>
                        <td>${member.package}</td>
                        <td><span style="color: ${member.status === 'Active' ? '#4caf50' : '#ff9800'};">${member.status}</span></td>
                    `;
                });
            }
        }

        // Additional functions
        function viewBill(billID) {
            alert(`Viewing bill ${billID} - This would open a detailed receipt view.`);
        }

        function downloadReceipt(receiptID) {
            // Create a simple receipt download simulation
            const receiptData = {
                id: receiptID,
                memberName: 'Rahul Sharma',
                memberID: 'GYM001',
                amount: '₹2,500',
                date: '12 Aug 2025',
                package: 'Premium Annual',
                gymName: 'FitTracker Pro Gym'
            };
            
            const receiptContent = `
FITTRACKER PRO GYM
Digital Receipt
========================
Receipt ID: ${receiptData.id}
Date: ${receiptData.date}
Member: ${receiptData.memberName}
Member ID: ${receiptData.memberID}
Package: ${receiptData.package}
Amount Paid: ${receiptData.amount}
Payment Status: PAID
========================
Thank you for your payment!
            `;
            
            const blob = new Blob([receiptContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Receipt_${receiptID}.txt`;
            a.click();
            URL.revokeObjectURL(url);
        }

        // Bill creation handler
        document.getElementById('createBillForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const memberID = document.getElementById('billMemberID').value;
            const amount = document.getElementById('billAmount').value;
            const description = document.getElementById('billDescription').value;
            
            // Check if member exists
            const member = membersData.find(m => m.id === memberID);
            if (!member) {
                alert('Member not found!');
                return;
            }
            
            // Create bill (in a real app, this would be saved to database)
            const billID = 'BILL' + String(Date.now()).slice(-6);
            alert(`Bill ${billID} created successfully for ${member.name}!\nAmount: ₹${amount}\nDescription: ${description}`);
            
            closeModal('createBillModal');
            this.reset();
        });

        // Modal click outside to close
        window.addEventListener('click', function(e) {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });

        // Initialize search functionality
        document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchRecords();
            }
        });

        // Notification system
        function sendNotification(memberID, message) {
            alert(`Notification sent to member ${memberID}: ${message}`);
        }

        // Package management
        const packages = [
            { id: 'basic-monthly', name: 'Basic Monthly', price: 1500, duration: '1 month' },
            { id: 'premium-monthly', name: 'Premium Monthly', price: 2500, duration: '1 month' },
            { id: 'premium-annual', name: 'Premium Annual', price: 25000, duration: '12 months' }
        ];

        // Supplement store data
        const supplements = [
            { id: 'SUPP001', name: 'Whey Protein', price: 2500, stock: 50 },
            { id: 'SUPP002', name: 'Creatine', price: 1200, stock: 30 },
            { id: 'SUPP003', name: 'BCAA', price: 1800, stock: 25 }
        ];

        // Diet plans data
        const dietPlans = [
            { id: 'DIET001', name: 'Weight Loss Plan', calories: 1500, duration: '4 weeks' },
            { id: 'DIET002', name: 'Muscle Gain Plan', calories: 2500, duration: '8 weeks' },
            { id: 'DIET003', name: 'Maintenance Plan', calories: 2000, duration: 'Ongoing' }
        ];

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Set default credentials in demo mode
            console.log('Demo Credentials:');
            console.log('Admin - Username: admin, Password: admin123');
            console.log('Member - Member ID: GYM001, Password: member123');
            console.log('User Search - Access Code: search, Password: search123');
            
            // Show welcome message
            const welcomeMsg = document.createElement('div');
            welcomeMsg.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #4caf50;
                color: white;
                padding: 15px;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 1000;
                max-width: 300px;
                font-size: 0.9rem;
            `;
            welcomeMsg.innerHTML = `
                <strong>Demo Mode Active</strong><br>
                Use the credentials in console for testing.
                <button onclick="this.parentElement.remove()" style="float: right; background: none; border: none; color: white; font-size: 16px; cursor: pointer; margin-top: 5px;">&times;</button>
            `;
            document.body.appendChild(welcomeMsg);
            
            // Auto-remove welcome message after 10 seconds
            setTimeout(() => {
                if (welcomeMsg.parentElement) {
                    welcomeMsg.remove();
                }
            }, 10000);
        });

        // Advanced search with filters
        function advancedSearch(filters = {}) {
            let results = membersData;
            
            if (filters.status) {
                results = results.filter(member => member.status === filters.status);
            }
            
            if (filters.package) {
                results = results.filter(member => member.package.includes(filters.package));
            }
            
            return results;
        }

        // Export functionality
        function exportReport(reportType) {
            let data = '';
            const currentDate = new Date().toLocaleDateString();
            
            switch(reportType) {
                case 'members':
                    data = `Members Report - ${currentDate}\n\n`;
                    data += 'ID\tName\tPhone\tPackage\tStatus\tNext Payment\n';
                    membersData.forEach(member => {
                        data += `${member.id}\t${member.name}\t${member.phone}\t${member.package}\t${member.status}\t${member.nextPayment}\n`;
                    });
                    break;
                    
                case 'revenue':
                    data = `Revenue Report - ${currentDate}\n\n`;
                    data += 'Total Members: ' + membersData.length + '\n';
                    data += 'Active Members: ' + membersData.filter(m => m.status === 'Active').length + '\n';
                    data += 'Monthly Revenue: ₹1,24,500\n';
                    data += 'Pending Payments: 14\n';
                    break;
                    
                default:
                    data = 'Report data not available';
            }
            
            const blob = new Blob([data], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${reportType}_report_${currentDate.replace(/\//g, '-')}.txt`;
            a.click();
            URL.revokeObjectURL(url);
        }

        // Payment reminder system
        function checkPaymentReminders() {
            const today = new Date();
            const reminderMembers = membersData.filter(member => {
                const paymentDate = new Date(member.nextPayment);
                const daysUntilPayment = Math.ceil((paymentDate - today) / (1000 * 60 * 60 * 24));
                return daysUntilPayment <= 7 && daysUntilPayment > 0;
            });
            
            return reminderMembers;
        }

        // Gym schedule management
        const gymSchedule = {
            'Monday': { open: '06:00', close: '22:00', status: 'Open' },
            'Tuesday': { open: '06:00', close: '22:00', status: 'Open' },
            'Wednesday': { open: '06:00', close: '22:00', status: 'Open' },
            'Thursday': { open: '06:00', close: '22:00', status: 'Open' },
            'Friday': { open: '06:00', close: '22:00', status: 'Open' },
            'Saturday': { open: '07:00', close: '20:00', status: 'Open' },
            'Sunday': { open: '08:00', close: '18:00', status: 'Open' }
        };

        // Feature enhancement placeholder functions
        function manageSupplements() {
            alert('Supplement store management would be implemented here with inventory tracking, sales, and restocking alerts.');
        }

        function manageDietPlans() {
            alert('Diet plan management would include nutritionist consultation, meal planning, and progress tracking.');
        }

        function managePersonalTraining() {
            alert('Personal training module would include trainer scheduling, session booking, and progress monitoring.');
        }

        // Performance tracking
        function trackMemberProgress(memberID) {
            alert(`Progress tracking for ${memberID} would show workout history, body measurements, and fitness goals.`);
        }

        // Feedback system
        function collectFeedback(memberID) {
            alert('Feedback system would collect member satisfaction, suggestions, and service ratings.');
        }

        console.log('🏋️ FitTracker Pro - Gym Management System Loaded Successfully!');
        console.log('Features: Digital receipts, member management, billing, notifications, reports, and more!');