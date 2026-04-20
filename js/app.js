function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(pageId).style.display = 'block';
    
    document.querySelectorAll('.nav-item').forEach(nav => {
        nav.classList.remove('active');
        if (nav.innerText.toLowerCase().includes(pageId.substring(0, 2))) {
            nav.classList.add('active');
        }
    });

    if (pageId === 'dashboard') loadStats();
    if (pageId === 'orders') loadOrders();
}

async function loadStats() {
    console.log('통계 데이터 로딩 중...');
    try {
        // 실제 백엔드 연동 전에는 더미 데이터로 먼저 보여줌
        const stats = {
            totalUserCount: 12500,
            todayOrderCount: 45,
            statusMetrics: { Payment: 12 }
        };

        document.getElementById('total-users').innerText = stats.totalUserCount.toLocaleString();
        document.getElementById('today-orders').innerText = stats.todayOrderCount.toLocaleString();
        document.getElementById('active-payments').innerText = stats.statusMetrics.Payment.toLocaleString();

        renderAuditLog();
    } catch (e) {
        alert('데이터 로드 실패: 백엔드 서버를 확인하세요.');
    }
}

function renderAuditLog() {
    const timeline = document.getElementById('audit-timeline');
    const logs = [
        { time: '방금 전', action: 'VIEW_DASHBOARD', user: 'admin-vibe', desc: '대시보드 통계 조회' },
        { time: '10분 전', action: 'ORDER_APPROVE', user: 'admin-vibe', desc: '주문 ORD_123 승인' },
        { time: '1시간 전', action: 'LOGIN', user: 'admin-vibe', desc: '시스템 접속' }
    ];

    timeline.innerHTML = logs.map(log => `
        <div class="timeline-item">
            <div class="timeline-time">${log.time} - ${log.user}</div>
            <div class="timeline-content">${log.desc} [${log.action}]</div>
        </div>
    `).join('');
}

async function loadOrders() {
    const list = document.getElementById('order-list');
    const orders = [
        { id: 'ORD_20260420_01', user: 'user_01', status: 'COMPLETED' },
        { id: 'ORD_20260420_02', user: 'user_02', status: 'PENDING' }
    ];

    list.innerHTML = orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.user}</td>
            <td><span style="color: ${order.status === 'COMPLETED' ? 'var(--success-color)' : 'orange'}">${order.status}</span></td>
            <td><button style="padding: 4px 8px; font-size: 12px; cursor: pointer;">상세보기</button></td>
        </tr>
    `).join('');
}

// 초기 로딩
window.onload = () => {
    loadStats();
};
