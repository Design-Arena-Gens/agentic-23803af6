import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>ربات مترجم نوت‌بوک</title>
        <meta name="description" content="ربات تلگرام برای ترجمه نوت‌بوک‌های LLM به فارسی" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '3rem',
          maxWidth: '600px',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
        }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            🤖 ربات مترجم نوت‌بوک
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
            فایل نوت‌بوک (.ipynb) خود را در تلگرام ارسال کنید
          </p>
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem',
            marginBottom: '2rem'
          }}>
            <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>راهنما</h2>
            <ol style={{ textAlign: 'right', lineHeight: '2', fontSize: '1rem' }}>
              <li>ربات تلگرام را استارت کنید</li>
              <li>فایل .ipynb خود را ارسال کنید</li>
              <li>ربات محتوای نوت‌بوک را استخراج و با ChatGPT ترجمه می‌کند</li>
              <li>نتیجه ترجمه شده به فارسی را دریافت کنید</li>
            </ol>
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '10px',
            padding: '1rem',
            fontSize: '0.9rem'
          }}>
            <p>✅ پشتیبانی از نوت‌بوک‌های Jupyter</p>
            <p>✅ ترجمه با ChatGPT</p>
            <p>✅ خروجی فارسی روان و طبیعی</p>
          </div>
        </div>
      </main>
    </>
  );
}
