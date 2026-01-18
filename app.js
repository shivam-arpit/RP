// Pune Route Management App - Complete Implementation
class PuneRouteManager {
    constructor() {
        this.currentPage = 'home';
        this.user = {
            name: 'Rajesh Sharma',
            area: 'Pune City',
            employeeId: 'EMP2023001',
            designation: 'Field Sales Executive'
        };
        
        this.notifications = [];
        this.routes = [];
        this.orders = [];
        this.customers = [];
        this.analyticsData = {};
        this.charts = {};
        
        this.init();
    }
    
    init() {
        this.loadPuneData();
        this.setupEventListeners();
        this.updateNotificationBar();
        this.loadHomePage();
        this.updateTime();
        
        setInterval(() => this.updateTime(), 60000);
        setInterval(() => this.simulateRealTimeUpdates(), 15000);
    }
    
    loadPuneData() {
        // Pune-specific data
        this.routes = [
            {
                id: 1,
                name: 'Shivaji Nagar Route',
                area: 'Central Pune',
                status: 'active',
                shops: 12,
                completed: 7,
                distance: '18 km',
                duration: '6 hrs',
                progress: 58,
                color: '#FF9933', // Saffron
                shopsList: [
                    { name: 'Dorabjee Store', type: 'Supermarket', status: 'completed', contact: '9876543210', sales: '₹45,000', lat: 18.5314, lng: 73.8446 },
                    { name: 'Kayani Bakery', type: 'Bakery', status: 'completed', contact: '9876543211', sales: '₹12,500', lat: 18.5260, lng: 73.8452 },
                    { name: 'FC Road Electronics', type: 'Electronics', status: 'completed', contact: '9876543212', sales: '₹78,000', lat: 18.5280, lng: 73.8400 },
                    { name: 'Chitale Bandhu', type: 'Sweet Shop', status: 'completed', contact: '9876543213', sales: '₹23,000', lat: 18.5250, lng: 73.8420 },
                    { name: 'SGS Mall Stores', type: 'Mall', status: 'completed', contact: '9876543214', sales: '₹1,20,000', lat: 18.5300, lng: 73.8380 },
                    { name: 'Budhwar Peth Market', type: 'Wholesale', status: 'completed', contact: '9876543215', sales: '₹2,50,000', lat: 18.5270, lng: 73.8500 },
                    { name: 'Appa Balwant Chowk', type: 'General Store', status: 'completed', contact: '9876543216', sales: '₹34,000', lat: 18.5240, lng: 73.8480 },
                    { name: 'Tilak Road Shops', type: 'Retail', status: 'pending', contact: '9876543217', sales: '', lat: 18.5210, lng: 73.8460 },
                    { name: 'Deccan Gymkhana', type: 'Premium', status: 'pending', contact: '9876543218', sales: '', lat: 18.5200, lng: 73.8420 },
                    { name: 'JM Road Outlets', type: 'Retail', status: 'pending', contact: '9876543219', sales: '', lat: 18.5190, lng: 73.8400 },
                    { name: 'FC Road Restaurants', type: 'Hospitality', status: 'pending', contact: '9876543220', sales: '', lat: 18.5180, lng: 73.8380 },
                    { name: 'Law College Road', type: 'Educational', status: 'pending', contact: '9876543221', sales: '', lat: 18.5160, lng: 73.8360 }
                ]
            },
            {
                id: 2,
                name: 'Kothrud Route',
                area: 'West Pune',
                status: 'pending',
                shops: 8,
                completed: 3,
                distance: '14 km',
                duration: '5 hrs',
                progress: 38,
                color: '#138808', // Green
                shopsList: [
                    { name: 'Karishma Society Shops', type: 'Residential', status: 'completed', contact: '9876543222', sales: '₹28,000', lat: 18.5079, lng: 73.8079 },
                    { name: 'Sai Supermarket', type: 'Supermarket', status: 'completed', contact: '9876543223', sales: '₹56,000', lat: 18.5085, lng: 73.8100 },
                    { name: 'Bhumkar Chowk Stores', type: 'Retail', status: 'completed', contact: '9876543224', sales: '₹19,500', lat: 18.5090, lng: 73.8120 },
                    { name: 'Paud Road Market', type: 'Market', status: 'pending', contact: '9876543225', sales: '', lat: 18.5100, lng: 73.8150 },
                    { name: 'Dahanukar Colony', type: 'Residential', status: 'pending', contact: '9876543226', sales: '', lat: 18.5110, lng: 73.8170 },
                    { name: 'MIT College Area', type: 'Educational', status: 'pending', contact: '9876543227', sales: '', lat: 18.5120, lng: 73.8190 },
                    { name: 'Kothrud Depot', type: 'Wholesale', status: 'pending', contact: '9876543228', sales: '', lat: 18.5130, lng: 73.8210 },
                    { name: 'Vanaz Corner', type: 'Retail', status: 'pending', contact: '9876543229', sales: '', lat: 18.5140, lng: 73.8230 }
                ]
            },
            {
                id: 3,
                name: 'Hinjewadi Route',
                area: 'IT Park',
                status: 'active',
                shops: 6,
                completed: 4,
                distance: '22 km',
                duration: '4 hrs',
                progress: 67,
                color: '#8B4513', // Saddle Brown for Pune
                shopsList: [
                    { name: 'Hinjewadi Phase 1', type: 'IT Park', status: 'completed', contact: '9876543230', sales: '₹89,000', lat: 18.5916, lng: 73.7389 },
                    { name: 'Rajnigandha Tower', type: 'Commercial', status: 'completed', contact: '9876543231', sales: '₹45,000', lat: 18.5920, lng: 73.7400 },
                    { name: 'Wakad Shops', type: 'Retail', status: 'completed', contact: '9876543232', sales: '₹32,000', lat: 18.5930, lng: 73.7420 },
                    { name: 'Balewadi Stores', type: 'Sports', status: 'completed', contact: '9876543233', sales: '₹28,000', lat: 18.5940, lng: 73.7440 },
                    { name: 'Baner Road', type: 'Premium', status: 'pending', contact: '9876543234', sales: '', lat: 18.5950, lng: 73.7460 },
                    { name: 'Aundh IT Park', type: 'IT Park', status: 'pending', contact: '9876543235', sales: '', lat: 18.5960, lng: 73.7480 }
                ]
            },
            {
                id: 4,
                name: 'Hadapsar Route',
                area: 'Industrial',
                status: 'pending',
                shops: 10,
                completed: 2,
                distance: '16 km',
                duration: '5.5 hrs',
                progress: 20,
                color: '#800080', // Purple
                shopsList: [
                    { name: 'Hadapsar Market', type: 'Wholesale', status: 'completed', contact: '9876543236', sales: '₹1,50,000', lat: 18.5072, lng: 73.9417 },
                    { name: 'Mundhwa Stores', type: 'Industrial', status: 'completed', contact: '9876543237', sales: '₹68,000', lat: 18.5080, lng: 73.9430 },
                    { name: 'Kharadi IT Park', type: 'IT Park', status: 'pending', contact: '9876543238', sales: '', lat: 18.5090, lng: 73.9450 },
                    { name: 'Magarpatta City', type: 'Commercial', status: 'pending', contact: '9876543239', sales: '', lat: 18.5100, lng: 73.9470 },
                    { name: 'Viman Nagar', type: 'Residential', status: 'pending', contact: '9876543240', sales: '', lat: 18.5110, lng: 73.9490 },
                    { name: 'Nagpur Road Shops', type: 'Highway', status: 'pending', contact: '9876543241', sales: '', lat: 18.5120, lng: 73.9510 },
                    { name: 'Wagholi Market', type: 'Rural', status: 'pending', contact: '9876543242', sales: '', lat: 18.5130, lng: 73.9530 },
                    { name: 'Keshav Nagar', type: 'Residential', status: 'pending', contact: '9876543243', sales: '', lat: 18.5140, lng: 73.9550 },
                    { name: 'Loni Market', type: 'Agricultural', status: 'pending', contact: '9876543244', sales: '', lat: 18.5150, lng: 73.9570 },
                    { name: 'Bhosari MIDC', type: 'Industrial', status: 'pending', contact: '9876543245', sales: '', lat: 18.5160, lng: 73.9590 }
                ]
            }
        ];
        
        // Orders data
        this.orders = [
            { id: 1, shop: 'Dorabjee Store', date: '2024-03-15', items: 12, value: '₹45,000', status: 'delivered' },
            { id: 2, shop: 'Kayani Bakery', date: '2024-03-15', items: 5, value: '₹12,500', status: 'delivered' },
            { id: 3, shop: 'FC Road Electronics', date: '2024-03-15', items: 8, value: '₹78,000', status: 'processing' },
            { id: 4, shop: 'SGS Mall Stores', date: '2024-03-14', items: 25, value: '₹1,20,000', status: 'delivered' },
            { id: 5, shop: 'Budhwar Peth Market', date: '2024-03-14', items: 42, value: '₹2,50,000', status: 'delivered' }
        ];
        
        // Customer activity
        this.customers = [
            { id: 1, name: 'Dorabjee Store', lastVisit: 'Today', frequency: 'Weekly', loyalty: 'Gold', potential: 'High' },
            { id: 2, name: 'SGS Mall Stores', lastVisit: 'Today', frequency: 'Daily', loyalty: 'Platinum', potential: 'Very High' },
            { id: 3, name: 'Budhwar Peth Market', lastVisit: 'Yesterday', frequency: 'Weekly', loyalty: 'Gold', potential: 'High' },
            { id: 4, name: 'Karishma Society Shops', lastVisit: '2 days ago', frequency: 'Monthly', loyalty: 'Silver', potential: 'Medium' }
        ];
        
        // Analytics data
        this.analyticsData = {
            dailyVisits: [8, 12, 10, 15, 9, 11, 14],
            monthlyRevenue: [125000, 145000, 165000, 185000, 205000, 225000],
            routeEfficiency: [78, 85, 92, 65, 88, 76, 94],
            customerSatisfaction: [4.2, 4.5, 4.8, 4.3, 4.6, 4.7, 4.9],
            productCategories: [
                { category: 'Electronics', value: 35 },
                { category: 'Groceries', value: 25 },
                { category: 'Clothing', value: 20 },
                { category: 'Home Goods', value: 15 },
                { category: 'Others', value: 5 }
            ]
        };
        
        // Notifications
        this.notifications = [
            { id: 1, type: 'warning', message: 'Traffic alert: Heavy traffic on Shivaji Nagar route', time: '10:30 AM' },
            { id: 2, type: 'info', message: 'New order from Dorabjee Store: ₹45,000', time: '11:15 AM' },
            { id: 3, type: 'success', message: 'Visit completed: Kayani Bakery', time: '11:45 AM' },
            { id: 4, type: 'info', message: 'Meeting scheduled: Area Manager at 3 PM', time: '12:30 PM' }
        ];
    }
    
    setupEventListeners() {
        document.addEventListener('click', (e) => {
            // Navigation
            if (e.target.closest('.nav-item')) {
                e.preventDefault();
                const navItem = e.target.closest('.nav-item');
                const page = navItem.dataset.page;
                this.navigateTo(page);
            }
            
            // Feature cards
            if (e.target.closest('.feature-card')) {
                const card = e.target.closest('.feature-card');
                const feature = card.dataset.feature;
                this.openFeatureDetails(feature);
            }
            
            // Route cards
            if (e.target.closest('.route-card')) {
                const card = e.target.closest('.route-card');
                const routeId = parseInt(card.dataset.routeId);
                this.openRouteDetails(routeId);
            }
            
            // Route action buttons
            if (e.target.closest('.route-action-btn')) {
                const btn = e.target.closest('.route-action-btn');
                const action = btn.dataset.action;
                const routeId = parseInt(btn.dataset.routeId);
                this.handleRouteAction(action, routeId);
            }
            
            // Search
            if (e.target.closest('#search-btn') || (e.target.closest('#route-search') && e.key === 'Enter')) {
                this.performSearch();
            }
            
            // Notification buttons
            if (e.target.closest('#refresh-notifications')) {
                this.refreshNotifications();
            }
            
            if (e.target.closest('#clear-notifications')) {
                this.clearNotifications();
            }
            
            // Analytics period buttons
            if (e.target.closest('.period-btn')) {
                const btn = e.target.closest('.period-btn');
                const period = btn.dataset.period;
                this.changeAnalyticsPeriod(period);
            }
        });
        
        // Search input keypress
        document.addEventListener('keypress', (e) => {
            if (e.target.id === 'route-search' && e.key === 'Enter') {
                this.performSearch();
            }
        });
    }
    
    navigateTo(page) {
        this.currentPage = page;
        
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');
        
        // Load page content
        switch(page) {
            case 'home':
                this.loadHomePage();
                break;
            case 'routes':
                this.loadRoutesPage();
                break;
            case 'analytics':
                this.loadAnalyticsPage();
                break;
            case 'settings':
                this.loadSettingsPage();
                break;
        }
    }
    
    loadHomePage() {
        const totalVisits = this.routes.reduce((sum, route) => sum + route.shops, 0);
        const completedVisits = this.routes.reduce((sum, route) => sum + route.completed, 0);
        const progressPercent = Math.round((completedVisits / totalVisits) * 100);
        
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = `
            <div class="home-container">
                <div class="home-header">
                    <h1>Welcome, ${this.user.name}!</h1>
                    <p>${this.user.designation} | ${this.user.area}</p>
                    <div style="margin-top: 10px; font-size: 12px; opacity: 0.9;">
                        <i class="fas fa-map-marker-alt"></i> Pune, Maharashtra | Employee ID: ${this.user.employeeId}
                    </div>
                </div>
                
                <div class="features-grid">
                    <div class="feature-card order-management" data-feature="order-management">
                        <i class="fas fa-clipboard-list"></i>
                        <h3>Order Management</h3>
                        <p>Manage customer orders</p>
                        <span class="feature-badge">${this.orders.length}</span>
                    </div>
                    
                    <div class="feature-card customer-activity" data-feature="customer-activity">
                        <i class="fas fa-chart-line"></i>
                        <h3>Customer Activity</h3>
                        <p>Track customer interactions</p>
                    </div>
                    
                    <div class="feature-card route-management" data-feature="route-management">
                        <i class="fas fa-route"></i>
                        <h3>Route Management</h3>
                        <p>Plan daily routes</p>
                        <span class="feature-badge">${this.routes.length}</span>
                    </div>
                    
                    <div class="feature-card my-visits" data-feature="my-visits">
                        <i class="fas fa-store"></i>
                        <h3>My Visits</h3>
                        <p>View scheduled visits</p>
                        <span class="feature-badge">${totalVisits}</span>
                    </div>
                    
                    <div class="feature-card customer-map" data-feature="customer-map">
                        <i class="fas fa-map-marked-alt"></i>
                        <h3>Customer Map</h3>
                        <p>View Pune customer locations</p>
                    </div>
                    
                    <div class="feature-card my-activity" data-feature="my-activity">
                        <i class="fas fa-chart-pie"></i>
                        <h3>My Activity</h3>
                        <p>Track your performance</p>
                    </div>
                    
                    <div class="feature-card leave" data-feature="leave">
                        <i class="fas fa-calendar-alt"></i>
                        <h3>Leave</h3>
                        <p>Apply for time off</p>
                    </div>
                </div>
                
                <div class="stats-container">
                    <h2>Today's Summary</h2>
                    <div class="stats-grid">
                        <div class="stat-item">
                            <div class="stat-value">${totalVisits}</div>
                            <div class="stat-label">Total Visits</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${completedVisits}</div>
                            <div class="stat-label">Completed</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${totalVisits - completedVisits}</div>
                            <div class="stat-label">Pending</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${this.getTotalDistance()}km</div>
                            <div class="stat-label">Total Distance</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${this.getTotalRevenue()}</div>
                            <div class="stat-label">Today's Revenue</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${progressPercent}%</div>
                            <div class="stat-label">Progress</div>
                        </div>
                    </div>
                </div>
                
                <div class="progress-container">
                    <div class="progress-header">
                        <span>Daily Progress</span>
                        <span>${progressPercent}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 0%"></div>
                    </div>
                </div>
                
                <div class="stats-container">
                    <h2>Recent Orders</h2>
                    <div id="recent-orders">
                        ${this.getRecentOrdersHTML()}
                    </div>
                </div>
            </div>
        `;
        
        // Animate progress bar
        setTimeout(() => {
            const progressFill = document.querySelector('.progress-fill');
            if (progressFill) {
                progressFill.style.width = `${progressPercent}%`;
            }
        }, 100);
    }
    
    loadRoutesPage() {
        const mainContent = document.getElementById('main-content');
        
        mainContent.innerHTML = `
            <div class="routes-container">
                <div class="routes-header">
                    <h1>Pune Route Management</h1>
                    <p>Manage your daily routes across Pune</p>
                </div>
                
                <div class="search-box">
                    <input type="text" id="route-search" placeholder="Search Pune routes or shops...">
                    <button id="search-btn"><i class="fas fa-search"></i></button>
                </div>
                
                <!-- Map at the top -->
                <div class="map-container" style="margin-top: 20px;">
                    <div id="map"></div>
                    <div class="map-overlay">
                        <div class="map-stats">
                            <div class="map-stat">
                                <div class="map-stat-value">${this.routes.length}</div>
                                <div class="map-stat-label">Routes</div>
                            </div>
                            <div class="map-stat">
                                <div class="map-stat-value">${this.getTotalShops()}</div>
                                <div class="map-stat-label">Shops</div>
                            </div>
                            <div class="map-stat">
                                <div class="map-stat-value">${this.getCompletedShops()}</div>
                                <div class="map-stat-label">Completed</div>
                            </div>
                        </div>
                        <div class="map-controls">
                            <button class="map-control-btn" id="zoom-in"><i class="fas fa-plus"></i></button>
                            <button class="map-control-btn" id="zoom-out"><i class="fas fa-minus"></i></button>
                            <button class="map-control-btn" id="locate-me"><i class="fas fa-crosshairs"></i></button>
                            <button class="map-control-btn" id="refresh-map"><i class="fas fa-sync-alt"></i></button>
                        </div>
                    </div>
                </div>
                
                <!-- Routes list at the bottom -->
                <div class="routes-list" id="routes-list" style="margin-top: 20px;">
                    <h2 style="color: #2c3e50; font-size: 18px; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #eee;">Pune Routes</h2>
                    ${this.getRoutesHTML()}
                </div>
            </div>
        `;
        
        // Initialize map
        setTimeout(() => this.initMap(), 100);
        
        // Add event listeners for map controls
        setTimeout(() => {
            document.getElementById('zoom-in')?.addEventListener('click', () => {
                if (window.map) window.map.zoomIn();
            });
            
            document.getElementById('zoom-out')?.addEventListener('click', () => {
                if (window.map) window.map.zoomOut();
            });
            
            document.getElementById('locate-me')?.addEventListener('click', () => {
                this.locateUser();
            });
            
            document.getElementById('refresh-map')?.addEventListener('click', () => {
                this.refreshMap();
            });
        }, 200);
    }
    
    loadAnalyticsPage() {
        const mainContent = document.getElementById('main-content');
        
        mainContent.innerHTML = `
            <div class="analytics-container">
                <div class="analytics-header">
                    <h1>Analytics Dashboard</h1>
                    <p>Track your performance and insights</p>
                </div>
                
                <div class="analytics-period">
                    <button class="period-btn active" data-period="today">Today</button>
                    <button class="period-btn" data-period="week">This Week</button>
                    <button class="period-btn" data-period="month">This Month</button>
                    <button class="period-btn" data-period="quarter">This Quarter</button>
                </div>
                
                <div class="chart-container">
                    <h2><i class="fas fa-chart-line"></i> Daily Visits Trend</h2>
                    <div class="chart-wrapper">
                        <canvas id="visitsChart"></canvas>
                    </div>
                </div>
                
                <div class="chart-container">
                    <h2><i class="fas fa-rupee-sign"></i> Monthly Revenue</h2>
                    <div class="chart-wrapper">
                        <canvas id="revenueChart"></canvas>
                    </div>
                </div>
                
                <div class="stats-container">
                    <h2>Performance Metrics</h2>
                    <div class="stats-grid">
                        <div class="stat-item">
                            <div class="stat-value">${this.getCompletionRate()}%</div>
                            <div class="stat-label">Visit Completion</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">4.7</div>
                            <div class="stat-label">Avg. Rating</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${this.getDailyOrders()}</div>
                            <div class="stat-label">Orders/Day</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${this.getAvgVisitTime()}</div>
                            <div class="stat-label">Avg. Visit Time</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${this.getRouteEfficiency()}%</div>
                            <div class="stat-label">Route Efficiency</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${this.getCustomerSatisfaction()}%</div>
                            <div class="stat-label">Customer Satisfaction</div>
                        </div>
                    </div>
                </div>
                
                <div class="chart-container">
                    <h2><i class="fas fa-chart-pie"></i> Product Categories</h2>
                    <div class="chart-wrapper">
                        <canvas id="categoryChart"></canvas>
                    </div>
                </div>
                
                <div class="chart-container">
                    <h2><i class="fas fa-tachometer-alt"></i> Route Efficiency</h2>
                    <div class="chart-wrapper">
                        <canvas id="efficiencyChart"></canvas>
                    </div>
                </div>
            </div>
        `;
        
        // Initialize charts
        setTimeout(() => this.initCharts(), 200);
    }
    
    loadSettingsPage() {
        const mainContent = document.getElementById('main-content');
        
        mainContent.innerHTML = `
            <div class="settings-container">
                <div class="settings-header">
                    <h1>Settings</h1>
                    <p>Manage your application preferences</p>
                </div>
                
                <div class="settings-list">
                    <div class="setting-item" data-setting="profile" style="border-left-color: #3498db;">
                        <div class="setting-info">
                            <div class="setting-icon" style="background-color: #3498db;">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="setting-text">
                                <h3>Profile Settings</h3>
                                <p>Update your personal information</p>
                            </div>
                        </div>
                        <div class="setting-arrow">
                            <i class="fas fa-chevron-right"></i>
                        </div>
                    </div>
                    
                    <div class="setting-item" data-setting="notifications" style="border-left-color: #2ecc71;">
                        <div class="setting-info">
                            <div class="setting-icon" style="background-color: #2ecc71;">
                                <i class="fas fa-bell"></i>
                            </div>
                            <div class="setting-text">
                                <h3>Notifications</h3>
                                <p>Manage your notification preferences</p>
                            </div>
                        </div>
                        <div class="setting-toggle">
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="notifications" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="setting-item" data-setting="appearance" style="border-left-color: #f39c12;">
                        <div class="setting-info">
                            <div class="setting-icon" style="background-color: #f39c12;">
                                <i class="fas fa-palette"></i>
                            </div>
                            <div class="setting-text">
                                <h3>Dark Mode</h3>
                                <p>Switch between light and dark themes</p>
                            </div>
                        </div>
                        <div class="setting-toggle">
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="darkMode">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="setting-item" data-setting="gps" style="border-left-color: #1abc9c;">
                        <div class="setting-info">
                            <div class="setting-icon" style="background-color: #1abc9c;">
                                <i class="fas fa-map-marker-alt"></i>
                            </div>
                            <div class="setting-text">
                                <h3>GPS Tracking</h3>
                                <p>Enable real-time location tracking</p>
                            </div>
                        </div>
                        <div class="setting-toggle">
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="gpsTracking" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="setting-item" data-setting="data" style="border-left-color: #9b59b6;">
                        <div class="setting-info">
                            <div class="setting-icon" style="background-color: #9b59b6;">
                                <i class="fas fa-database"></i>
                            </div>
                            <div class="setting-text">
                                <h3>Data Sync</h3>
                                <p>Configure data synchronization</p>
                            </div>
                        </div>
                        <div class="setting-toggle">
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="autoSync" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="setting-item" data-setting="about" style="border-left-color: #e74c3c;">
                        <div class="setting-info">
                            <div class="setting-icon" style="background-color: #e74c3c;">
                                <i class="fas fa-info-circle"></i>
                            </div>
                            <div class="setting-text">
                                <h3>About App</h3>
                                <p>App version and information</p>
                            </div>
                        </div>
                        <div class="setting-arrow">
                            <i class="fas fa-chevron-right"></i>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add settings toggle listeners
        setTimeout(() => {
            document.querySelectorAll('.toggle-switch input').forEach(toggle => {
                toggle.addEventListener('change', (e) => {
                    const setting = e.target.dataset.setting;
                    const value = e.target.checked;
                    this.updateSetting(setting, value);
                });
            });
        }, 100);
    }
    
    initMap() {
        if (!document.getElementById('map')) return;
        
        // Center on Pune
        const puneCenter = [18.5204, 73.8567];
        
        // Create map
        window.map = L.map('map').setView(puneCenter, 12);
        
        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(window.map);
        
        // Add markers for Pune shops
        this.routes.forEach(route => {
            route.shopsList.forEach(shop => {
                const markerColor = shop.status === 'completed' ? '#2ecc71' : 
                                  shop.status === 'pending' ? '#f39c12' : '#e74c3c';
                
                const markerIcon = L.divIcon({
                    className: 'custom-marker',
                    html: `<div style="background-color: ${markerColor}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.3); cursor: pointer;"></div>`,
                    iconSize: [20, 20],
                    iconAnchor: [10, 10]
                });
                
                const marker = L.marker([shop.lat, shop.lng], { icon: markerIcon })
                    .addTo(window.map)
                    .bindPopup(`
                        <div style="min-width: 200px;">
                            <h3 style="margin: 0 0 10px 0; color: #2c3e50;">${shop.name}</h3>
                            <p style="margin: 5px 0;"><strong>Type:</strong> ${shop.type}</p>
                            <p style="margin: 5px 0;"><strong>Status:</strong> ${shop.status}</p>
                            <p style="margin: 5px 0;"><strong>Contact:</strong> ${shop.contact}</p>
                            <p style="margin: 5px 0;"><strong>Sales:</strong> ${shop.sales || 'Pending'}</p>
                            <p style="margin: 5px 0;"><strong>Route:</strong> ${route.name}</p>
                        </div>
                    `);
            });
        });
        
        // Add user location marker (Shivaji Nagar as example)
        const userIcon = L.divIcon({
            className: 'user-marker',
            html: `<div style="background-color: #3498db; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 15px rgba(52,152,219,0.7); display: flex; align-items: center; justify-content: center;"><i class="fas fa-user" style="color: white; font-size: 14px;"></i></div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });
        
        L.marker([18.5314, 73.8446], { icon: userIcon })
            .addTo(window.map)
            .bindPopup('<strong>Your Current Location</strong><br>Shivaji Nagar, Pune');
        
        // Add Pune boundaries
        const puneBounds = [
            [18.40, 73.75], // Southwest
            [18.65, 73.95]  // Northeast
        ];
        
        L.rectangle(puneBounds, {
            color: "#ff9933",
            weight: 2,
            fillOpacity: 0.05
        }).addTo(window.map);
    }
    
    initCharts() {
        // Destroy existing charts
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        
        // Visits Chart
        const visitsCtx = document.getElementById('visitsChart');
        if (visitsCtx) {
            this.charts.visits = new Chart(visitsCtx, {
                type: 'line',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Daily Visits',
                        data: this.analyticsData.dailyVisits,
                        borderColor: '#3498db',
                        backgroundColor: 'rgba(52, 152, 219, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: 'rgba(0,0,0,0.05)'
                            }
                        },
                        x: {
                            grid: {
                                color: 'rgba(0,0,0,0.05)'
                            }
                        }
                    }
                }
            });
        }
        
        // Revenue Chart
        const revenueCtx = document.getElementById('revenueChart');
        if (revenueCtx) {
            this.charts.revenue = new Chart(revenueCtx, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Monthly Revenue (₹)',
                        data: this.analyticsData.monthlyRevenue,
                        backgroundColor: [
                            'rgba(46, 204, 113, 0.7)',
                            'rgba(52, 152, 219, 0.7)',
                            'rgba(155, 89, 182, 0.7)',
                            'rgba(241, 196, 15, 0.7)',
                            'rgba(230, 126, 34, 0.7)',
                            'rgba(231, 76, 60, 0.7)'
                        ],
                        borderColor: [
                            '#2ecc71',
                            '#3498db',
                            '#9b59b6',
                            '#f1c40f',
                            '#e67e22',
                            '#e74c3c'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: 'rgba(0,0,0,0.05)'
                            },
                            ticks: {
                                callback: function(value) {
                                    return '₹' + value.toLocaleString('en-IN');
                                }
                            }
                        }
                    }
                }
            });
        }
        
        // Category Chart
        const categoryCtx = document.getElementById('categoryChart');
        if (categoryCtx) {
            this.charts.category = new Chart(categoryCtx, {
                type: 'doughnut',
                data: {
                    labels: this.analyticsData.productCategories.map(c => c.category),
                    datasets: [{
                        data: this.analyticsData.productCategories.map(c => c.value),
                        backgroundColor: [
                            '#3498db',
                            '#2ecc71',
                            '#9b59b6',
                            '#f1c40f',
                            '#e74c3c'
                        ],
                        borderWidth: 2,
                        borderColor: '#fff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
        
        // Efficiency Chart
        const efficiencyCtx = document.getElementById('efficiencyChart');
        if (efficiencyCtx) {
            this.charts.efficiency = new Chart(efficiencyCtx, {
                type: 'radar',
                data: {
                    labels: ['Planning', 'Execution', 'Time Mgmt', 'Sales', 'Service', 'Feedback'],
                    datasets: [{
                        label: 'Route Efficiency',
                        data: this.analyticsData.routeEfficiency,
                        backgroundColor: 'rgba(52, 152, 219, 0.2)',
                        borderColor: '#3498db',
                        borderWidth: 2,
                        pointBackgroundColor: '#3498db'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        r: {
                            beginAtZero: true,
                            max: 100,
                            ticks: {
                                display: false
                            }
                        }
                    }
                }
            });
        }
    }
    
    // Feature Details Modal
    openFeatureDetails(feature) {
        const featureData = {
            'order-management': {
                title: 'Order Management',
                icon: 'fa-clipboard-list',
                color: '#3498db',
                description: 'Manage all customer orders, track order status, and process new orders across Pune.',
                content: this.getOrderManagementContent()
            },
            'customer-activity': {
                title: 'Customer Activity',
                icon: 'fa-chart-line',
                color: '#2ecc71',
                description: 'View customer interaction history, purchase patterns, and engagement metrics.',
                content: this.getCustomerActivityContent()
            },
            'route-management': {
                title: 'Route Management',
                icon: 'fa-route',
                color: '#9b59b6',
                description: 'Plan, optimize, and track your daily routes across Pune for maximum efficiency.',
                content: this.getRouteManagementContent()
            },
            'my-visits': {
                title: 'My Visits',
                icon: 'fa-store',
                color: '#e74c3c',
                description: 'See your scheduled visits, check visit details, and update visit status.',
                content: this.getMyVisitsContent()
            },
            'customer-map': {
                title: 'Customer Map',
                icon: 'fa-map-marked-alt',
                color: '#1abc9c',
                description: 'Visualize all customer locations on an interactive map of Pune for better planning.',
                content: this.getCustomerMapContent()
            },
            'my-activity': {
                title: 'My Activity',
                icon: 'fa-chart-pie',
                color: '#f39c12',
                description: 'Track your daily performance metrics and activity reports.',
                content: this.getMyActivityContent()
            },
            'leave': {
                title: 'Leave Application',
                icon: 'fa-calendar-alt',
                color: '#34495e',
                description: 'Apply for time off, check leave balance, and view approval status.',
                content: this.getLeaveContent()
            }
        };
        
        const data = featureData[feature];
        if (!data) return;
        
        const modalHTML = `
            <div class="modal-overlay" id="feature-modal">
                <div class="modal-content" style="max-width: 500px;">
                    <div class="modal-header">
                        <h2><i class="fas ${data.icon}" style="color: ${data.color}; margin-right: 10px;"></i> ${data.title}</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body" style="max-height: 60vh; overflow-y: auto;">
                        <p style="margin-bottom: 20px; color: #7f8c8d;">${data.description}</p>
                        ${data.content}
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" id="close-modal">
                            <i class="fas fa-times"></i> Close
                        </button>
                        <button class="btn btn-primary" id="refresh-feature">
                            <i class="fas fa-sync-alt"></i> Refresh
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('modals-container').innerHTML = modalHTML;
        
        // Add event listeners
        document.getElementById('close-modal').addEventListener('click', () => {
            document.getElementById('feature-modal').remove();
        });
        
        document.querySelector('.modal-close').addEventListener('click', () => {
            document.getElementById('feature-modal').remove();
        });
        
        document.getElementById('refresh-feature').addEventListener('click', () => {
            this.showToast(`Refreshing ${data.title}...`, 'success');
        });
        
        // Close on overlay click
        document.getElementById('feature-modal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('feature-modal')) {
                document.getElementById('feature-modal').remove();
            }
        });
    }
    
    // Content methods for feature details
    getOrderManagementContent() {
        return `
            <div class="analytics-detail-card">
                <div class="analytics-metrics">
                    <div class="metric-card">
                        <div class="metric-value">${this.orders.length}</div>
                        <div class="metric-label">Total Orders</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">₹${this.getTotalOrdersValue()}</div>
                        <div class="metric-label">Total Value</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${this.getPendingOrders()}</div>
                        <div class="metric-label">Pending</div>
                    </div>
                </div>
                
                <h3>Recent Orders</h3>
                <div class="order-list">
                    ${this.orders.map(order => `
                        <div class="order-item">
                            <div class="order-product">
                                <div class="order-product-name">${order.shop}</div>
                                <div class="order-product-sku">${order.date} | ${order.items} items</div>
                            </div>
                            <div class="order-qty">${order.value}</div>
                            <span class="status-${order.status}">${order.status}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    getCustomerActivityContent() {
        return `
            <div class="analytics-detail-card">
                <div class="analytics-metrics">
                    <div class="metric-card">
                        <div class="metric-value">${this.customers.length}</div>
                        <div class="metric-label">Active Customers</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${this.getNewCustomersThisWeek()}</div>
                        <div class="metric-label">New This Week</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${this.getCustomerRetention()}%</div>
                        <div class="metric-label">Retention Rate</div>
                    </div>
                </div>
                
                <h3>Customer Overview</h3>
                <div class="activity-log">
                    ${this.customers.map(customer => `
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i class="fas fa-store"></i>
                            </div>
                            <div class="activity-details">
                                <div class="activity-text">
                                    <strong>${customer.name}</strong> - Last visit: ${customer.lastVisit}
                                </div>
                                <div class="activity-time">
                                    Loyalty: ${customer.loyalty} | Frequency: ${customer.frequency} | Potential: ${customer.potential}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    getRouteManagementContent() {
        return `
            <div class="analytics-detail-card">
                <div class="analytics-metrics">
                    <div class="metric-card">
                        <div class="metric-value">${this.routes.length}</div>
                        <div class="metric-label">Total Routes</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${this.getTotalShops()}</div>
                        <div class="metric-label">Total Shops</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${this.getRouteEfficiency()}%</div>
                        <div class="metric-label">Efficiency</div>
                    </div>
                </div>
                
                <h3>Route Details</h3>
                <div class="routes-list">
                    ${this.routes.map(route => `
                        <div class="route-card" data-route-id="${route.id}">
                            <div class="route-card-header">
                                <h3>${route.name}</h3>
                                <div class="route-status status-${route.status}">${route.status}</div>
                            </div>
                            <div class="route-details">
                                <div>${route.shops} Shops</div>
                                <div>${route.distance}</div>
                                <div>${route.duration}</div>
                            </div>
                            <div class="route-shops">
                                <div class="shop-progress">
                                    <div class="progress-circle">
                                        <svg>
                                            <circle class="progress-circle-bg" cx="30" cy="30" r="25"></circle>
                                            <circle class="progress-circle-fill" cx="30" cy="30" r="25" 
                                                stroke-dashoffset="${157 - (157 * route.progress / 100)}"></circle>
                                        </svg>
                                        <div class="progress-text">${route.progress}%</div>
                                    </div>
                                    <div>
                                        <div><strong>${route.completed} completed</strong>, ${route.shops - route.completed} pending</div>
                                        <div style="font-size: 12px; color: #7f8c8d;">Area: ${route.area}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    getMyVisitsContent() {
        const totalVisits = this.routes.reduce((sum, route) => sum + route.shops, 0);
        const completedVisits = this.routes.reduce((sum, route) => sum + route.completed, 0);
        
        return `
            <div class="analytics-detail-card">
                <div class="analytics-metrics">
                    <div class="metric-card">
                        <div class="metric-value">${totalVisits}</div>
                        <div class="metric-label">Scheduled</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${completedVisits}</div>
                        <div class="metric-label">Completed</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${totalVisits - completedVisits}</div>
                        <div class="metric-label">Pending</div>
                    </div>
                </div>
                
                <h3>Today's Visit Schedule</h3>
                <div class="visit-timeline">
                    ${this.routes.flatMap(route => 
                        route.shopsList.map(shop => `
                            <div class="timeline-item">
                                <div class="timeline-time">${this.getRandomTime()}</div>
                                <div class="timeline-content">
                                    <div class="timeline-shop">${shop.name}</div>
                                    <div>
                                        <span class="timeline-status status-${shop.status}">${shop.status}</span>
                                        <span style="margin-left: 10px; font-size: 12px; color: #7f8c8d;">${route.name}</span>
                                    </div>
                                    <div style="font-size: 12px; color: #7f8c8d; margin-top: 5px;">
                                        ${shop.type} | Contact: ${shop.contact}
                                    </div>
                                </div>
                            </div>
                        `)
                    ).slice(0, 8).join('')}
                </div>
            </div>
        `;
    }
    
    getCustomerMapContent() {
        return `
            <div class="analytics-detail-card">
                <div style="height: 300px; background: #f8f9fa; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                    <div style="text-align: center;">
                        <i class="fas fa-map-marked-alt" style="font-size: 48px; color: #1abc9c; margin-bottom: 15px;"></i>
                        <h3>Pune Customer Map</h3>
                        <p style="color: #7f8c8d;">Interactive map showing all customer locations across Pune</p>
                    </div>
                </div>
                
                <div class="analytics-metrics">
                    <div class="metric-card">
                        <div class="metric-value">${this.getTotalShops()}</div>
                        <div class="metric-label">Total Locations</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">4</div>
                        <div class="metric-label">Pune Zones</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${this.getCoverageArea()}km²</div>
                        <div class="metric-label">Coverage Area</div>
                    </div>
                </div>
                
                <button class="btn btn-primary" style="width: 100%; margin-top: 20px;" onclick="app.navigateTo('routes')">
                    <i class="fas fa-map"></i> Open Full Map View
                </button>
            </div>
        `;
    }
    
    getMyActivityContent() {
        return `
            <div class="analytics-detail-card">
                <div class="analytics-metrics">
                    <div class="metric-card">
                        <div class="metric-value">${this.getCompletionRate()}%</div>
                        <div class="metric-label">Daily Target</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${this.getDailyOrders()}</div>
                        <div class="metric-label">Orders/Day</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">4.7</div>
                        <div class="metric-label">Avg. Rating</div>
                    </div>
                </div>
                
                <h3>Performance Overview</h3>
                <div style="margin: 20px 0;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>Productivity</span>
                        <span>${this.getProductivity()}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${this.getProductivity()}%"></div>
                    </div>
                </div>
                
                <div style="margin: 20px 0;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>Customer Satisfaction</span>
                        <span>${this.getCustomerSatisfaction()}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${this.getCustomerSatisfaction()}%"></div>
                    </div>
                </div>
                
                <div style="margin: 20px 0;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>Route Efficiency</span>
                        <span>${this.getRouteEfficiency()}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${this.getRouteEfficiency()}%"></div>
                    </div>
                </div>
            </div>
        `;
    }
    
    getLeaveContent() {
        return `
            <div class="analytics-detail-card">
                <div class="leave-balance">
                    <div class="balance-card">
                        <div class="balance-days">18</div>
                        <div class="balance-label">Available</div>
                    </div>
                    <div class="balance-card">
                        <div class="balance-days">7</div>
                        <div class="balance-label">Taken</div>
                    </div>
                    <div class="balance-card">
                        <div class="balance-days">25</div>
                        <div class="balance-label">Total</div>
                    </div>
                </div>
                
                <h3>Apply for Leave</h3>
                <div class="leave-form">
                    <div class="form-group">
                        <label>Leave Type</label>
                        <select class="form-control">
                            <option>Casual Leave</option>
                            <option>Sick Leave</option>
                            <option>Earned Leave</option>
                            <option>Maternity Leave</option>
                            <option>Paternity Leave</option>
                        </select>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label>From Date</label>
                            <input type="date" class="form-control" value="2024-03-20">
                        </div>
                        <div class="form-group">
                            <label>To Date</label>
                            <input type="date" class="form-control" value="2024-03-22">
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label>Reason</label>
                        <textarea class="form-control" rows="3" placeholder="Enter reason for leave..."></textarea>
                    </div>
                    
                    <button class="btn btn-primary" style="width: 100%;">
                        <i class="fas fa-paper-plane"></i> Submit Leave Application
                    </button>
                </div>
            </div>
        `;
    }
    
    // Helper methods
    getRecentOrdersHTML() {
        return this.orders.slice(0, 3).map(order => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #eee;">
                <div>
                    <div style="font-weight: 600;">${order.shop}</div>
                    <div style="font-size: 12px; color: #7f8c8d;">${order.date} • ${order.items} items</div>
                </div>
                <div style="font-weight: 600; color: #27ae60;">${order.value}</div>
            </div>
        `).join('');
    }
    
    getRoutesHTML() {
        return this.routes.map(route => `
            <div class="route-card" data-route-id="${route.id}">
                <div class="route-card-header">
                    <h3>${route.name}</h3>
                    <div class="route-status status-${route.status}">${route.status}</div>
                </div>
                <div class="route-details">
                    <div>${route.shops} Shops</div>
                    <div>${route.distance}</div>
                    <div>${route.duration}</div>
                </div>
                <div class="route-shops">
                    <div class="shop-progress">
                        <div class="progress-circle">
                            <svg>
                                <circle class="progress-circle-bg" cx="30" cy="30" r="25"></circle>
                                <circle class="progress-circle-fill" cx="30" cy="30" r="25" 
                                    stroke-dashoffset="${157 - (157 * route.progress / 100)}"></circle>
                            </svg>
                            <div class="progress-text">${route.progress}%</div>
                        </div>
                        <div>
                            <div><strong>${route.completed} completed</strong>, ${route.shops - route.completed} pending</div>
                            <div style="font-size: 12px; color: #7f8c8d;">Area: ${route.area}</div>
                        </div>
                    </div>
                    <div class="route-actions">
                        <button class="route-action-btn" data-action="start" data-route-id="${route.id}" title="Start Route">
                            <i class="fas fa-play"></i>
                        </button>
                        <button class="route-action-btn" data-action="details" data-route-id="${route.id}" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="route-action-btn" data-action="navigate" data-route-id="${route.id}" title="Navigate">
                            <i class="fas fa-directions"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Data calculation methods
    getTotalShops() {
        return this.routes.reduce((sum, route) => sum + route.shops, 0);
    }
    
    getCompletedShops() {
        return this.routes.reduce((sum, route) => sum + route.completed, 0);
    }
    
    getCompletionRate() {
        const total = this.getTotalShops();
        const completed = this.getCompletedShops();
        return total > 0 ? Math.round((completed / total) * 100) : 0;
    }
    
    getTotalDistance() {
        return this.routes.reduce((total, route) => {
            const distance = parseInt(route.distance);
            return total + (isNaN(distance) ? 0 : distance);
        }, 0);
    }
    
    getTotalRevenue() {
        const total = this.orders.reduce((sum, order) => {
            const value = parseInt(order.value.replace(/[^0-9]/g, ''));
            return sum + (isNaN(value) ? 0 : value);
        }, 0);
        return '₹' + total.toLocaleString('en-IN');
    }
    
    getTotalOrdersValue() {
        const total = this.orders.reduce((sum, order) => {
            const value = parseInt(order.value.replace(/[^0-9]/g, ''));
            return sum + (isNaN(value) ? 0 : value);
        }, 0);
        return total.toLocaleString('en-IN');
    }
    
    getPendingOrders() {
        return this.orders.filter(order => order.status === 'processing').length;
    }
    
    getNewCustomersThisWeek() {
        return Math.floor(Math.random() * 5) + 2;
    }
    
    getCustomerRetention() {
        return Math.floor(Math.random() * 20) + 75;
    }
    
    getDailyOrders() {
        return this.orders.filter(order => order.date === '2024-03-15').length;
    }
    
    getAvgVisitTime() {
        return Math.floor(Math.random() * 10) + 25 + ' min';
    }
    
    getRouteEfficiency() {
        return Math.floor(Math.random() * 15) + 80;
    }
    
    getCustomerSatisfaction() {
        return Math.floor(Math.random() * 10) + 85;
    }
    
    getProductivity() {
        return Math.floor(Math.random() * 10) + 85;
    }
    
    getCoverageArea() {
        return (this.getTotalDistance() * 2).toFixed(1);
    }
    
    getRandomTime() {
        const hours = ['9:00', '10:30', '11:15', '12:00', '13:45', '14:30', '15:15', '16:00'];
        return hours[Math.floor(Math.random() * hours.length)] + ' AM';
    }
    
    // Action methods
    handleRouteAction(action, routeId) {
        const route = this.routes.find(r => r.id === routeId);
        if (!route) return;
        
        switch(action) {
            case 'start':
                route.status = 'active';
                this.showToast(`Starting ${route.name} in Pune...`, 'success');
                if (this.currentPage === 'routes') this.loadRoutesPage();
                break;
                
            case 'details':
                this.openRouteDetails(routeId);
                break;
                
            case 'navigate':
                this.showToast(`Opening navigation to ${route.name} in Google Maps...`, 'info');
                break;
        }
    }
    
    openRouteDetails(routeId) {
        const route = this.routes.find(r => r.id === routeId);
        if (!route) return;
        
        const modalHTML = `
            <div class="modal-overlay" id="route-details-modal">
                <div class="modal-content" style="max-width: 500px;">
                    <div class="modal-header">
                        <h2><i class="fas fa-route" style="color: ${route.color}; margin-right: 10px;"></i> ${route.name}</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body" style="max-height: 60vh; overflow-y: auto;">
                        <div style="display: flex; gap: 15px; margin-bottom: 20px;">
                            <div style="text-align: center; flex: 1;">
                                <div style="font-size: 24px; font-weight: bold; color: ${route.color};">${route.shops}</div>
                                <div style="font-size: 12px; color: #7f8c8d;">Total Shops</div>
                            </div>
                            <div style="text-align: center; flex: 1;">
                                <div style="font-size: 24px; font-weight: bold; color: ${route.color};">${route.completed}</div>
                                <div style="font-size: 12px; color: #7f8c8d;">Completed</div>
                            </div>
                            <div style="text-align: center; flex: 1;">
                                <div style="font-size: 24px; font-weight: bold; color: ${route.color};">${route.distance}</div>
                                <div style="font-size: 12px; color: #7f8c8d;">Distance</div>
                            </div>
                        </div>
                        
                        <h3>Route Area: ${route.area}, Pune</h3>
                        <p style="color: #7f8c8d; margin-bottom: 15px;">${route.description || 'This route covers multiple shops in the area.'}</p>
                        
                        <h3>Shops on this route:</h3>
                        <div style="max-height: 250px; overflow-y: auto;">
                            ${route.shopsList.map(shop => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border-bottom: 1px solid #eee;">
                                    <div>
                                        <div style="font-weight: 600;">${shop.name}</div>
                                        <div style="font-size: 12px; color: #7f8c8d;">
                                            ${shop.type} | Contact: ${shop.contact}
                                        </div>
                                        <div style="font-size: 11px; color: #7f8c8d; margin-top: 3px;">
                                            Sales: ${shop.sales || 'Pending'} | 
                                            <span class="status-${shop.status}" style="padding: 2px 8px; border-radius: 10px;">${shop.status}</span>
                                        </div>
                                    </div>
                                    <button class="btn btn-primary" style="padding: 5px 15px; font-size: 12px;" data-shop="${shop.name}">
                                        ${shop.status === 'completed' ? 'View' : 'Visit'}
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" id="close-details-modal">
                            <i class="fas fa-times"></i> Close
                        </button>
                        <button class="btn btn-primary" id="start-route-btn">
                            <i class="fas fa-play"></i> Start This Route
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('modals-container').innerHTML = modalHTML;
        
        // Add event listeners
        document.getElementById('close-details-modal').addEventListener('click', () => {
            document.getElementById('route-details-modal').remove();
        });
        
        document.querySelector('.modal-close').addEventListener('click', () => {
            document.getElementById('route-details-modal').remove();
        });
        
        document.getElementById('start-route-btn').addEventListener('click', () => {
            this.handleRouteAction('start', routeId);
            document.getElementById('route-details-modal').remove();
        });
        
        // Close on overlay click
        document.getElementById('route-details-modal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('route-details-modal')) {
                document.getElementById('route-details-modal').remove();
            }
        });
    }
    
    // Other methods
    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const timeElement = document.querySelector('.notification-time');
        if (timeElement) {
            timeElement.textContent = timeString;
        }
    }
    
    updateNotificationBar() {
        const pendingVisits = this.getTotalShops() - this.getCompletedShops();
        const notificationText = document.querySelector('.notification-text');
        if (notificationText) {
            notificationText.textContent = `${pendingVisits} pending visits in Pune`;
        }
        
        // Update routes badge
        const routesBadge = document.getElementById('routes-badge');
        if (routesBadge) {
            routesBadge.textContent = this.routes.length;
        }
    }
    
    performSearch() {
        const searchInput = document.getElementById('route-search');
        const query = searchInput.value.trim();
        
        if (query === '') {
            this.showToast('Please enter a search term', 'error');
            return;
        }
        
        const results = this.routes.filter(route => 
            route.name.toLowerCase().includes(query.toLowerCase()) ||
            route.area.toLowerCase().includes(query.toLowerCase()) ||
            route.shopsList.some(shop => shop.name.toLowerCase().includes(query.toLowerCase()))
        );
        
        if (results.length === 0) {
            this.showToast(`No results found for "${query}" in Pune`, 'error');
        } else {
            this.showToast(`Found ${results.length} route(s) matching "${query}"`, 'success');
        }
    }
    
    changeAnalyticsPeriod(period) {
        document.querySelectorAll('.period-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
        
        this.showToast(`Showing analytics for ${period}`, 'info');
        
        // Update charts with new data
        setTimeout(() => {
            if (this.charts.visits) {
                // Simulate new data
                const newData = Array(7).fill(0).map(() => Math.floor(Math.random() * 10) + 5);
                this.charts.visits.data.datasets[0].data = newData;
                this.charts.visits.update();
            }
        }, 300);
    }
    
    refreshNotifications() {
        this.showToast('Refreshing notifications...', 'info');
        setTimeout(() => {
            this.showToast('Notifications updated', 'success');
        }, 1000);
    }
    
    clearNotifications() {
        if (this.notifications.length === 0) {
            this.showToast('No notifications to clear', 'info');
            return;
        }
        
        this.notifications = [];
        this.updateNotificationBar();
        this.showToast('All notifications cleared', 'success');
    }
    
    updateSetting(setting, value) {
        this.showToast(`${setting} ${value ? 'enabled' : 'disabled'}`, 'success');
    }
    
    locateUser() {
        this.showToast('Locating your position in Pune...', 'info');
        setTimeout(() => {
            if (window.map) {
                window.map.setView([18.5314, 73.8446], 15);
                this.showToast('Located in Shivaji Nagar, Pune', 'success');
            }
        }, 1500);
    }
    
    refreshMap() {
        this.showToast('Refreshing Pune map...', 'info');
        setTimeout(() => {
            if (window.map) {
                window.map.setView([18.5204, 73.8567], 12);
                this.showToast('Map refreshed', 'success');
            }
        }, 1000);
    }
    
    showToast(message, type = 'info') {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        // Remove toast after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 3000);
    }
    
    simulateRealTimeUpdates() {
        // Randomly update visit status
        if (Math.random() > 0.5) {
            const activeRoutes = this.routes.filter(r => r.status === 'active' && r.completed < r.shops);
            if (activeRoutes.length > 0) {
                const randomRoute = activeRoutes[Math.floor(Math.random() * activeRoutes.length)];
                const pendingShops = randomRoute.shopsList.filter(s => s.status === 'pending');
                
                if (pendingShops.length > 0) {
                    const randomShop = pendingShops[0];
                    randomShop.status = 'completed';
                    randomShop.sales = `₹${Math.floor(Math.random() * 50000) + 10000}`;
                    randomRoute.completed++;
                    randomRoute.progress = Math.round((randomRoute.completed / randomRoute.shops) * 100);
                    
                    if (randomRoute.completed === randomRoute.shops) {
                        randomRoute.status = 'completed';
                    }
                    
                    this.updateNotificationBar();
                    
                    if (this.currentPage === 'home') {
                        this.loadHomePage();
                    } else if (this.currentPage === 'routes') {
                        this.loadRoutesPage();
                    }
                    
                    this.showToast(`Visit to ${randomShop.name} completed!`, 'success');
                }
            }
        }
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.app = new PuneRouteManager();
});