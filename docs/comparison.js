const preference = document.querySelector('#preference');
const keepSpeed = document.querySelector('#keep-speed');
const money = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 0 });

function aud(amount) {
  return `A$${money.format(amount)}`;
}

const plans = [...document.querySelectorAll('[data-plan]')].map((row) => {
  const { plan, monthly, introPrice = monthly, introMonths = 0, setup, upload } = row.dataset;
  const introductoryMonths = Number(introMonths);
  const annual = Number(introPrice) * introductoryMonths + Number(monthly) * (12 - introductoryMonths) + Number(setup);
  return { row, plan, upload: Number(upload), annual };
});

const current = plans.find(({ plan }) => plan === 'current');
const offers = plans.filter((plan) => plan !== current).sort((first, second) => first.annual - second.annual);

function updateRecommendation() {
  const cheapest = offers[0];
  const recommended = keepSpeed.checked
    ? offers.find(({ upload }) => upload >= current.upload)
    : cheapest;
  const saving = aud(current.annual - recommended.annual);

  for (const offer of offers) {
    const selected = offer === recommended;
    offer.row.classList.toggle('recommended', selected);
    offer.row.querySelector('.selection').hidden = !selected;
  }

  document.querySelector('#saving').textContent = saving;
  document.querySelector('#reason-title').textContent = keepSpeed.checked
    ? 'Keep the current upload speed.'
    : 'Take the lower-speed plan.';
  document.querySelector('#reason-copy').textContent = keepSpeed.checked
    ? `This plan costs ${aud(recommended.annual - cheapest.annual)} more in year one than the cheapest offer. It keeps 50 Mbps upload for large work files and saves ${saving} against the current bill.`
    : `The lower-speed plan saves ${saving} in the first year, including the price rise after month six. Upload speed drops from 50 Mbps to 20 Mbps.`;
}

keepSpeed.addEventListener('change', updateRecommendation);
updateRecommendation();
preference.hidden = false;
