document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .product-card {
            animation: fadeIn 0.5s ease-out;
        }

        @keyframes slideIn {
            from {
                transform: translateY(-100%);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(-100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // 過濾按鈕功能
    const filterButtons = document.querySelectorAll('.filterBtn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {

            filterButtons.forEach(btn => btn.classList.remove('active'));

            button.classList.add('active');

            // 獲取選中的類別
            const category = button.textContent.trim();

            // 過濾商品卡片
            productCards.forEach(card => {
                if (category === '全部書籍') {
                    card.style.display = 'block';
                    // 添加淡入動畫
                    card.style.animation = 'fadeIn 0.5s ease-out';
                } else {
                    if (card.dataset.category === category) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease-out';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // 兌換按鈕動畫效果
    const exchangeButtons = document.querySelectorAll('.exchangeBtn');
    exchangeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // 添加點擊動畫
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 100);

            const pointsRequiredText = button.parentElement.querySelector('.points-required').textContent;
            const pointsRequired = parseInt(pointsRequiredText.replace(/[^0-9]/g, '')); // 只保留數字

            const currentPointsText = document.querySelector('.pointsNumber').textContent;
            const currentPoints = parseInt(currentPointsText.replace(/[^0-9]/g, '')); // 只保留數字

            if (currentPoints >= pointsRequired) {
                if (confirm('確定要兌換此商品嗎？')) {
                    // 更新點數
                    const newPoints = currentPoints - pointsRequired;
                    document.querySelector('.pointsNumber').textContent = newPoints.toLocaleString(); // 添加千分位分隔符

                    showNotification('兌換成功！', 'success');
                }
            } else {
                showNotification(`點數不足！需要 ${pointsRequired} 點，您目前有 ${currentPoints} 點`, 'error');
            }
        });
    });

    // 通知功能
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.position = 'fixed';
        notification.style.top = '9vh'; // 導航欄高度相同
        notification.style.right = '20px';
        notification.style.padding = '1rem 2rem';
        notification.style.borderRadius = '0 0 5px 5px'; 
        notification.style.color = 'white';
        notification.style.backgroundColor = type === 'success' ? 'rgb(63, 169, 109)' : '#e74c3c';
        notification.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        notification.style.zIndex = '11'; // 確保在導航欄下方
        notification.style.animation = 'slideIn 0.5s ease-out';

        document.body.appendChild(notification);

        // 3秒後移除通知
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }
}); 