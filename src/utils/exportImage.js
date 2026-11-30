import html2canvas from 'html2canvas';

export async function exportImage(elementId) {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#0A0A0A',
      scale: 2,
      logging: false,
      useCORS: true
    });

    // 创建下载链接
    const link = document.createElement('a');
    link.download = `stroop-result-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (error) {
    console.error('导出图片失败:', error);
  }
}