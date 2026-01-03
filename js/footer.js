// 카카오 SDK 초기화 (나중에 앱 키 추가 후 활성화)
// Kakao.init('YOUR_APP_KEY');
// console.log('kakao sdk ready:', Kakao.isInitialized());

// 카카오톡 공유 버튼 (나중에 앱 키 추가 후 활성화)
/*
Kakao.Share.createDefaultButton({
  container: '#kakao-share-btn',
  objectType: 'feed',
  content: {
    title: '원석 & 상휴 결혼합니다.',
    description: '양재 At포레 | 26년 4월 5일 오후 12시 30분',
    imageUrl:
      'https://seokhyu0405.github.io/img/og_img.webp',
    link: {
      mobileWebUrl: 'https://seokhyu0405.github.io/',
      webUrl: 'https://seokhyu0405.github.io/',
    },
  },
  buttons: [
    {
      title: '웹으로 보기',
      link: {
        mobileWebUrl: 'https://seokhyu0405.github.io/',
        webUrl: 'https://seokhyu0405.github.io/',
      },
    }
  ],
});
*/

// 링크 복사 버튼 이벤트
document.getElementById('link-copy-btn').addEventListener('click', function() {
  navigator.clipboard.writeText(window.location.href)
    .then(() => {
      if (typeof showToast === 'function') {
        showToast('링크가 복사되었습니다!');
      } else {
        try { alert('링크가 복사되었습니다!'); } catch (e) {}
      }
    })
    .catch(err => {
      console.error('링크 복사 실패:', err);
      if (typeof showToast === 'function') {
        showToast('복사에 실패했습니다.');
      } else {
        try { alert('복사에 실패했습니다.'); } catch (e) {}
      }
    });
});
