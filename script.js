// Portfolio data (simulated)
const portfolioData = {
    totalValue: 1250000,
    dailyChange: 15750,
    dailyChangePercent: 1.28,
    yearlyReturn: 24.5,
    assets: [
        { symbol: 'AAPL', shares: 500, avgPrice: 150 },
        { symbol: 'MSFT', shares: 300, avgPrice: 320 },
        { symbol: 'GOOGL', shares: 200, avgPrice: 140 },
        { symbol: 'TSLA', shares: 150, avgPrice: 250 }
    ]
};

// Update portfolio statistics
function updatePortfolioStats() {
    document.getElementById('totalValue').textContent =
        `$${portfolioData.totalValue.toLocaleString()}`;

    document.getElementById('dailyChange').textContent =
        `$${portfolioData.dailyChange.toLocaleString()}`;

    const changePercent = document.getElementById('dailyChangePercent');
    changePercent.textContent = `+${portfolioData.dailyChangePercent}%`;
    changePercent.classList.add(portfolioData.dailyChangePercent >= 0 ? 'positive' : 'negative');

    document.getElementById('yearlyReturn').textContent =
        `+${portfolioData.yearlyReturn}%`;

    document.getElementById('assetCount').textContent =
        portfolioData.assets.length;
}

// Initialize TradingView Ticker Tape Widget
function initTickerTape() {
    new TradingView.widget({
        "autosize": true,
        "symbol_type": "stock",
        "symbols": [
            { "proName": "NASDAQ:AAPL", "title": "Apple" },
            { "proName": "NASDAQ:MSFT", "title": "Microsoft" },
            { "proName": "NASDAQ:GOOGL", "title": "Google" },
            { "proName": "NASDAQ:TSLA", "title": "Tesla" },
            { "proName": "NASDAQ:AMZN", "title": "Amazon" },
            { "proName": "NASDAQ:META", "title": "Meta" },
            { "proName": "NASDAQ:NVDA", "title": "NVIDIA" },
            { "proName": "NYSE:JPM", "title": "JPMorgan" }
        ],
        "showSymbolLogo": true,
        "colorTheme": "dark",
        "isTransparent": true,
        "displayMode": "adaptive",
        "locale": "tr",
        "container_id": "tradingview-widget-container__widget"
    });
}

// Initialize TradingView Advanced Chart Widget
function initAdvancedChart() {
    new TradingView.widget({
        "width": "100%",
        "height": 500,
        "symbol": "NASDAQ:AAPL",
        "interval": "D",
        "timezone": "Europe/Istanbul",
        "theme": "dark",
        "style": "1",
        "locale": "tr",
        "toolbar_bg": "#131722",
        "enable_publishing": false,
        "allow_symbol_change": true,
        "save_image": false,
        "container_id": "tradingview_chart",
        "studies": [
            "MASimple@tv-basicstudies",
            "RSI@tv-basicstudies"
        ],
        "backgroundColor": "#131722",
        "gridColor": "rgba(42, 46, 57, 0.5)",
        "hide_side_toolbar": false,
        "withdateranges": true,
        "details": true,
        "hotlist": true,
        "calendar": true
    });
}

// Initialize TradingView Mini Charts for Holdings
function initMiniCharts() {
    const miniWidgets = document.querySelectorAll('.tradingview-widget-mini');

    miniWidgets.forEach(widget => {
        const symbol = widget.getAttribute('data-symbol');

        // Create container for mini chart
        const containerId = `mini-chart-${symbol.replace(':', '-')}`;
        widget.id = containerId;

        new TradingView.MiniChart({
            "container_id": containerId,
            "symbol": symbol,
            "locale": "tr",
            "dateRange": "12M",
            "colorTheme": "dark",
            "trendLineColor": "#2962FF",
            "underLineColor": "rgba(41, 98, 255, 0.3)",
            "isTransparent": true,
            "autosize": true,
            "largeChartUrl": ""
        });
    });
}

// Initialize Market Overview Widget
function initMarketOverview() {
    new TradingView.widget({
        "width": "100%",
        "height": 400,
        "symbolsGroups": [
            {
                "name": "Indices",
                "symbols": [
                    { "name": "FOREXCOM:SPXUSD", "displayName": "S&P 500" },
                    { "name": "FOREXCOM:NSXUSD", "displayName": "Nasdaq 100" },
                    { "name": "FOREXCOM:DJI", "displayName": "Dow 30" }
                ]
            },
            {
                "name": "Teknoloji",
                "symbols": [
                    { "name": "NASDAQ:AAPL" },
                    { "name": "NASDAQ:MSFT" },
                    { "name": "NASDAQ:GOOGL" },
                    { "name": "NASDAQ:TSLA" }
                ]
            },
            {
                "name": "Kripto",
                "symbols": [
                    { "name": "BITSTAMP:BTCUSD", "displayName": "Bitcoin" },
                    { "name": "BITSTAMP:ETHUSD", "displayName": "Ethereum" }
                ]
            }
        ],
        "showSymbolLogo": true,
        "colorTheme": "dark",
        "isTransparent": false,
        "locale": "tr",
        "backgroundColor": "#131722",
        "container_id": "market-overview-widget"
    });
}

// Smooth scroll for navigation
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Contact form handler
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simulate form submission
            alert('Mesajınız alındı! En kısa sürede size dönüş yapacağız.');
            form.reset();
        });
    }
}

// Animate stats on scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.stat-card, .holding-card, .report-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Update real-time data (simulated)
function updateRealTimeData() {
    setInterval(() => {
        // Simulate small changes in portfolio value
        const randomChange = (Math.random() - 0.5) * 1000;
        portfolioData.dailyChange += randomChange;
        portfolioData.dailyChangePercent = (portfolioData.dailyChange / portfolioData.totalValue) * 100;

        // Update display
        document.getElementById('dailyChange').textContent =
            `$${Math.abs(portfolioData.dailyChange).toLocaleString()}`;

        const changePercent = document.getElementById('dailyChangePercent');
        const percentValue = Math.abs(portfolioData.dailyChangePercent).toFixed(2);
        changePercent.textContent = `${portfolioData.dailyChangePercent >= 0 ? '+' : '-'}${percentValue}%`;
        changePercent.className = 'stat-change ' + (portfolioData.dailyChangePercent >= 0 ? 'positive' : 'negative');
    }, 10000); // Update every 10 seconds
}

// Initialize ticker tape in header
function initHeaderTickerTape() {
    const tickerContainer = document.querySelector('.ticker-tape .tradingview-widget-container__widget');
    if (tickerContainer) {
        const script = document.createElement('script');
        script.type = 'text/javascript';
        script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
        script.async = true;
        script.innerHTML = JSON.stringify({
            "symbols": [
                { "proName": "FOREXCOM:SPXUSD", "title": "S&P 500" },
                { "proName": "FOREXCOM:NSXUSD", "title": "US 100" },
                { "proName": "FX_IDC:EURUSD", "title": "EUR to USD" },
                { "proName": "BITSTAMP:BTCUSD", "title": "Bitcoin" },
                { "proName": "NASDAQ:AAPL", "title": "Apple" },
                { "proName": "NASDAQ:TSLA", "title": "Tesla" },
                { "proName": "NASDAQ:MSFT", "title": "Microsoft" }
            ],
            "showSymbolLogo": true,
            "colorTheme": "dark",
            "isTransparent": true,
            "displayMode": "adaptive",
            "locale": "tr"
        });
        tickerContainer.appendChild(script);
    }
}

// Initialize all widgets and features when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing Investor Relations Portal...');

    // Update portfolio stats
    updatePortfolioStats();

    // Initialize TradingView widgets
    setTimeout(() => {
        initHeaderTickerTape();
        initAdvancedChart();
        initMiniCharts();
        initMarketOverview();
    }, 100);

    // Initialize interactive features
    initSmoothScroll();
    initContactForm();
    initScrollAnimations();
    updateRealTimeData();

    console.log('Portal initialized successfully!');
});

// Handle window resize for responsive charts
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        console.log('Window resized - charts will auto-adjust');
    }, 250);
});
