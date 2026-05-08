import React, { useEffect, useRef } from 'react';

/**
 * StarField 컴포넌트
 * Canvas API를 사용하여 배경에 움직이는 별무리를 생성합니다.
 * 몽환적인 분위기를 위해 별들의 크기, 속도, 불투명도를 무작위로 설정합니다.
 */
const StarField = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // 화면 크기에 맞게 캔버스 크기 조정
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // 별 객체 생성
    const stars = [];
    const starCount = 150;

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.2,
        opacity: Math.random(),
        opacityChange: Math.random() * 0.02,
      });
    }

    // 애니메이션 루프
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 배경 그라데이션 (미드나잇 네이비 심화)
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      gradient.addColorStop(0, '#0F1730');
      gradient.addColorStop(1, '#0B1026');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        // 별 그리기
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 201, 76, ${star.opacity})`;
        ctx.fill();

        // 위치 업데이트
        star.x += star.speedX;
        star.y += star.speedY;

        // 화면 밖으로 나가면 반대편에서 등장 (무한 루프)
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;

        // 반짝이는 효과 (불투명도 조절)
        star.opacity += star.opacityChange;
        if (star.opacity > 1 || star.opacity < 0.2) {
          star.opacityChange = -star.opacityChange;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
      }}
    />
  );
};

export default StarField;
