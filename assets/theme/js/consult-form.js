/* 상담 문의 폼: FormSubmit(https://formsubmit.co)으로 전송.
   자바스크립트가 동작하면 페이지 안에서 접수 결과를 보여주고,
   동작하지 않으면 폼의 기본 POST(서버 이동)로 그대로 전송된다. */
(function () {
    var form = document.getElementById('consult-form');
    if (!form || !window.fetch || !window.FormData) return;

    var okBox = form.querySelector('[data-form-alert]');
    var errBox = form.querySelector('[data-form-alert-danger]');
    var button = form.querySelector('button[type="submit"]');
    var buttonText = button ? button.textContent : '';
    var sending = false;

    function show(box) {
        if (!box) return;
        box.removeAttribute('hidden');
        if (box.scrollIntoView) box.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }

    function hide(box) {
        if (box) box.setAttribute('hidden', 'hidden');
    }

    form.addEventListener('submit', function (event) {
        if (sending) { event.preventDefault(); return; }
        event.preventDefault();
        sending = true;
        hide(okBox);
        hide(errBox);
        if (button) { button.disabled = true; button.textContent = '보내는 중...'; }

        var payload = {};
        new FormData(form).forEach(function (value, key) {
            if (key === '_honey') return;
            payload[key] = value;
        });

        fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
        }).then(function (response) {
            return response.json();
        }).then(function (result) {
            var success = result && (result.success === true || result.success === 'true');
            if (!success) throw new Error((result && result.message) || 'submit failed');
            form.reset();
            show(okBox);
        }).catch(function () {
            show(errBox);
        }).then(function () {
            sending = false;
            if (button) { button.disabled = false; button.textContent = buttonText; }
        });
    });
})();
