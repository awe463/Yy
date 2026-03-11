document.addEventListener('DOMContentLoaded', function() {
    const startARBtn = document.getElementById('startAR');
    const stopARBtn = document.getElementById('stopAR');
    const playCheerBtn = document.getElementById('playCheer');
    const cheerAudio = document.getElementById('cheerAudio');
    const arScene = document.getElementById('arScene');
    const demoPlaceholder = document.getElementById('demoPlaceholder');
    
    // AR场景配置
    let arSceneInitialized = false;
    
    // 启动AR体验
    startARBtn.addEventListener('click', function() {
        startARExperience();
    });
    // 播放加油音效
    if (playCheerBtn) {
        playCheerBtn.addEventListener('click', function() {
            if (cheerAudio) {
                cheerAudio.currentTime = 0;
                cheerAudio.play().catch(()=> showNotification('请在交互后允许播放音频', 'error'));
                showNotification('播放加油音效！', 'success');
            } else {
                showNotification('未找到音频文件 cheer.mp3，请将其放到项目根目录。', 'error');
            }
        });
    }
    
    // 停止AR体验
    stopARBtn.addEventListener('click', function() {
        stopARExperience();
    });
    
    function startARExperience() {
        // 隐藏占位符，显示AR场景
        demoPlaceholder.style.display = 'none';
        arScene.style.display = 'block';
        
        // 切换按钮显示
        startARBtn.style.display = 'none';
        stopARBtn.style.display = 'inline-block';
        
        // 如果AR场景尚未初始化，则初始化
        if (!arSceneInitialized) {
            // 显示加载器
            const loader = document.getElementById('arLoader');
            if (loader) loader.style.display = 'flex';
            initializeARScene();
            arSceneInitialized = true;
            // 隐藏加载提示
            setTimeout(()=>{ if (loader) loader.style.display = 'none'; }, 1600);
        }
    }
    
    function stopARExperience() {
        // 显示占位符，隐藏AR场景
        demoPlaceholder.style.display = 'flex';
        arScene.style.display = 'none';
        
        // 切换按钮显示
        startARBtn.style.display = 'inline-block';
        stopARBtn.style.display = 'none';
    }
    
    function initializeARScene() {
        // 创建A-Frame AR场景
        const sceneHTML = `
            <a-scene embedded arjs="sourceType: webcam; detectionMode: mono_and_matrix; matrixCodeType: 3x3;">
                <!-- 用于识别marker的相机 -->
                <a-marker preset="hiro">
                    <!-- 跑步运动员模型 -->
                    <a-entity 
                        position="0 0.5 0" 
                        scale="0.5 0.5 0.5"
                        animation="property: rotation; to: 0 360 0; loop: true; dur: 10000">
                        <a-box 
                            position="0 0.5 0" 
                            width="1" 
                            height="1" 
                            depth="1" 
                            color="#D32F2F"
                            animation="property: position; to: 0 1.5 0; dir: alternate; loop: true; dur: 2000">
                        </a-box>
                        <!-- 运动员标识 -->
                        <a-text 
                            value="运动员" 
                            align="center" 
                            position="0 -0.8 0" 
                            color="#1976D2" 
                            width="5">
                        </a-text>
                    </a-entity>
                </a-marker>
                
                <!-- 备用marker (kanji) -->
                <a-marker type="pattern" url="https://raw.githubusercontent.com/nicolocarpignoli/arjs-patterns/master/pattern-kanji.patt">
                    <!-- 五四旗帜模型 -->
                    <a-entity 
                        position="0 0.5 0" 
                        scale="0.6 0.6 0.6"
                        animation="property: rotation; to: 0 360 0; loop: true; dur: 15000">
                        <a-plane 
                            position="0 1 0" 
                            width="1.5" 
                            height="1" 
                            color="#1976D2"
                            animation="property: rotation; to: 0 0 10; dir: alternate; loop: true; dur: 3000">
                        </a-plane>
                        <!-- 五四标识 -->
                        <a-text 
                            value="五四" 
                            align="center" 
                            position="0 0.2 0.1" 
                            color="#FFFFFF" 
                            width="3">
                        </a-text>
                        <a-text 
                            value="青年节" 
                            align="center" 
                            position="0 -0.8 0" 
                            color="#D32F2F" 
                            width="5">
                        </a-text>
                    </a-entity>
                </a-marker>
                
                <!-- 静态相机 -->
                <a-entity camera></a-entity>
            </a-scene>
        `;
        
        // 将场景HTML插入到AR场景容器中
        arScene.innerHTML = sceneHTML;
        
        // 添加AR场景加载成功的提示
        setTimeout(() => {
            showNotification('AR场景已加载！请将摄像头对准识别图。', 'success');
        }, 1000);

        // 尝试为 marker 内元素添加触摸/点击交互
        setTimeout(() => {
            const scene = document.querySelector('a-scene');
            if (!scene) return;
            const masc = scene.querySelector('#mascot');
            if (masc) {
                masc.setAttribute('class', 'interactive');
                masc.addEventListener('click', () => {
                    if (cheerAudio) {
                        cheerAudio.currentTime = 0;
                        cheerAudio.play().catch(()=>{});
                    }
                    showNotification('挥舞的吉祥物：五四加油！', 'success');
                    // 简单动画：缩放脉冲
                    masc.setAttribute('animation__pulse', 'property: scale; to: 1.4 1.4 1.4; dur:300; dir: alternate; loop: 2');
                });
            }
        }, 1200);
    }
    
    function showNotification(message, type) {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        // 样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideIn 0.3s ease-out;
        `;
        
        // 添加到页面
        document.body.appendChild(notification);
        
        // 3秒后移除
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // 添加CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // 添加模型交互演示
    const modelCards = document.querySelectorAll('.model-card');
    modelCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            showNotification(`您点击了${title}模型预览`, 'success');
        });
    });
    
    // 添加知识问答功能
    function initQuizSystem() {
        const questions = [
            {
                question: "五四运动发生在哪一年？",
                options: ["1915", "1919", "1921", "1923"],
                answer: 1,
                buff: "获得加速buff！"
            },
            {
                question: "五四运动的口号是什么？",
                options: ["民主与科学", "爱国与进步", "外争主权，内除国贼", "以上都是"],
                answer: 2,
                buff: "获得护盾buff！"
            }
        ];
        
        // 创建问答UI
        const quizContainer = document.createElement('div');
        quizContainer.id = 'quiz-container';
        quizContainer.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            display: none;
            width: 80%;
            max-width: 500px;
        `;
        
        document.body.appendChild(quizContainer);
        
        // 添加触发问答的按钮
        const quizBtn = document.createElement('button');
        quizBtn.id = 'quiz-btn';
        quizBtn.textContent = '知识问答挑战';
        quizBtn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 10px 20px;
            background: #1976D2;
            color: white;
            border: none;
            border-radius: 5px;
            z-index: 1000;
        `;
        document.body.appendChild(quizBtn);
        
        // 问答交互逻辑
        quizBtn.addEventListener('click', function() {
            const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
            quizContainer.innerHTML = `
                <h3>${randomQuestion.question}</h3>
                <div class="options">
                    ${randomQuestion.options.map((option, index) => 
                        `<button class="option" data-index="${index}">${option}</button>`
                    ).join('')}
                </div>
            `;
            quizContainer.style.display = 'block';
            
            // 选项点击事件
            quizContainer.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', function() {
                    const selectedIndex = parseInt(this.dataset.index);
                    if(selectedIndex === randomQuestion.answer) {
                        showNotification(`回答正确！${randomQuestion.buff}`, 'success');
                        // 触发加速效果
                        const mascot = document.querySelector('#mascot');
                        if(mascot) {
                            mascot.setAttribute('animation__speed', 'property: position; to: 0 1.2 0; dur: 500; dir: alternate; loop: 2');
                        }
                    } else {
                        showNotification('回答错误！触发趣味路障~', 'error');
                        // 触发路障效果
                        const mascot = document.querySelector('#mascot');
                        if(mascot) {
                            mascot.setAttribute('animation__block', 'property: rotation; to: 0 0 10; dur: 500; dir: alternate; loop: 2');
                        }
                    }
                    quizContainer.style.display = 'none';
                });
            });
        });
    }
    
    // 初始化团体任务剧情
    function initTeamMission() {
        // 创建护旗接力任务按钮
        const missionBtn = document.createElement('button');
        missionBtn.id = 'mission-btn';
        missionBtn.textContent = '护旗接力任务';
        missionBtn.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            padding: 10px 20px;
            background: #D32F2F;
            color: white;
            border: none;
            border-radius: 5px;
            z-index: 1000;
        `;
        document.body.appendChild(missionBtn);
        
        // 任务交互逻辑
        missionBtn.addEventListener('click', function() {
            showNotification('护旗接力任务开始！请传递接力棒解锁剧情', 'success');
            
            // 模拟接力棒传递
            setTimeout(() => {
                showNotification('第一棒完成！解锁剧情：进步青年传递传单', 'success');
                
                // 在场景中添加传单元素
                const scene = document.querySelector('a-scene');
                if(scene) {
                    const marker = scene.querySelector('a-marker');
                    if(marker) {
                        const flyer = document.createElement('a-entity');
                        flyer.setAttribute('geometry', 'primitive: plane; width: 0.3; height: 0.4');
                        flyer.setAttribute('material', 'src: #flyer-texture; transparent: true');
                        flyer.setAttribute('position', '0 1.2 0');
                        flyer.setAttribute('animation', 'property: position; to: 0 1.5 0; dur: 2000; dir: alternate; loop: true');
                        marker.appendChild(flyer);
                    }
                }
            }, 2000);
        });
    }
    
    // 初始化新功能
    document.addEventListener('DOMContentLoaded', function() {
        initQuizSystem();
        initTeamMission();
    });

    // 当 aframe 场景就绪时，给吉祥物添加呼吸动画
    document.addEventListener('DOMContentLoaded', ()=>{
        const observer = new MutationObserver(()=>{
            const masc = document.querySelector('#mascot');
            if (masc && !masc.hasAttribute('animation__breath')){
                masc.setAttribute('animation__breath','property: scale; to: 1.12 1.12 1.12; dur:1200; dir: alternate; loop: true; easing: easeInOutSine');
                observer.disconnect();
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });
    });
});