(() => {
  const styles = document.createElement('style');
  styles.textContent = '.wallet-summary-card{display:flex!important;gap:12px!important;align-items:stretch!important;padding:13px!important}.wallet-mini{flex:1;display:flex;flex-direction:column;gap:5px;padding:6px}.wallet-mini+.wallet-mini{border-inline-start:1px solid #eadcf7;padding-inline-start:14px}.wallet-mini span{font-size:12px;color:#6b577d}.wallet-mini strong{font-size:20px!important;color:#4c1d63}.wallet-mini small{font-size:11px;color:#8b3ff0}.wallet-mini em{font-style:normal;font-size:10px;color:#867197}@media(max-width:560px){.wallet-summary-card{flex-direction:column!important}.wallet-mini+.wallet-mini{border-inline-start:0;border-top:1px solid #eadcf7;padding-inline-start:6px;padding-top:10px}}';
  document.head.append(styles);
  const renderWalletSummary = () => {
    const wallet = window.PartBartFeatures?.wallet?.();
    const card = document.getElementById('walletBalance')?.closest('.stat');
    if (!wallet || !card) return;
    const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
    const labels = lang === 'en'
      ? { money:'Money earned', hours:'Hours earned', helper:'Work & volunteering' }
      : { money:'الأموال المكتسبة', hours:'الساعات المكتسبة', helper:'العمل الجزئي والتطوع' };
    const amount = Number(wallet.balance || 0).toLocaleString(lang === 'en' ? 'en-US' : 'ar-SA');
    const hours = Number(wallet.hours || 64).toLocaleString(lang === 'en' ? 'en-US' : 'ar-SA');
    card.classList.add('wallet-summary-card');
    card.innerHTML = `<div class="wallet-mini"><span>💳 ${labels.money}</span><strong>${amount} <small>${lang === 'en' ? 'SAR' : 'ر.س'}</small></strong></div><div class="wallet-mini wallet-hours"><span>⏱ ${labels.hours}</span><strong>${hours} <small>${lang === 'en' ? 'hrs' : 'ساعة'}</small></strong><em>${labels.helper}</em></div>`;
  };
  document.addEventListener('DOMContentLoaded', renderWalletSummary);
  document.addEventListener('click', event => { if(event.target.closest('[data-lang]')) setTimeout(renderWalletSummary, 0); });
})();
