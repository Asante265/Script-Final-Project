document.addEventListener('DOMContentLoaded', function() {
            const roleOptions = document.querySelectorAll('.role-option');
            const managerLogin = document.getElementById('manager-login');
            const agentLogin = document.getElementById('agent-login');
            
            let selectedRole = 'manager';
            
            roleOptions.forEach(option => {
                option.addEventListener('click', function() {
                    roleOptions.forEach(opt => opt.classList.remove('active'));
                    this.classList.add('active');
                    selectedRole = this.getAttribute('data-role');
                    
                    if (selectedRole === 'manager') {
                        managerLogin.style.display = 'block';
                        agentLogin.style.display = 'none';
                    } else {
                        managerLogin.style.display = 'none';
                        agentLogin.style.display = 'block';
                    }
                });
            });
            
            const loginForm = document.getElementById('login-form');
            if (loginForm) {
                loginForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    if (selectedRole === 'manager') {
                        const username = document.getElementById('username').value;
                        const password = document.getElementById('password').value;
                        
                        if (username && password) {
                            window.location.href = 'manager-dashboard.html';
                        } else {
                            alert('Please enter both username and password');
                        }
                    } else if (selectedRole === 'agent') {
                        const phone = document.getElementById('phone').value;
                        const password = document.getElementById('agent-password').value;
                        
                        if (phone && password) {
                            window.location.href = 'agent-dashboard.html';
                        } else {
                            alert('Please enter both phone number and password');
                        }
                    }
                });
            }
        });