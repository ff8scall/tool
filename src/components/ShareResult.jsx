import React, { useEffect, useState } from 'react';
import { Image as ImageIcon, Share2 } from 'lucide-react';
import { saveImage, shareLink } from '../utils/shareResult';
import { track } from '../utils/track';

/** "Share link" and "save as image" for one result. `draw` returns a PNG blob.
 *  Give it `key={text}` so an older picture never stays next to a new result. */
const ShareResult = ({ testId, title, text, url, draw, isEn }) => {
    const [message, setMessage] = useState('');
    const [preview, setPreview] = useState('');

    useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

    const handleShare = async () => {
        const outcome = await shareLink({ title, text, url });
        if (outcome === 'cancelled') return;
        track('share_result', { test_id: testId, method: outcome });
        if (outcome === 'copied') setMessage(isEn ? 'Link copied. Paste it to a friend.' : '링크를 복사했어요. 친구에게 붙여넣어 보세요.');
        if (outcome === 'failed') setMessage(isEn ? `Copy this address: ${url}` : `이 주소를 복사해 주세요: ${url}`);
    };

    const handleImage = async () => {
        const blob = await draw();
        if (!blob) return;
        track('save_result_image', { test_id: testId });
        setPreview(URL.createObjectURL(blob));
        await saveImage(blob, `${testId}-result.png`);
    };

    return (
        <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                    type="button"
                    onClick={handleShare}
                    className="flex items-center justify-center gap-2 px-4 py-4 rounded-xl break-keep bg-amber-300 hover:bg-amber-200 text-slate-900 font-bold transition-colors"
                >
                    <Share2 className="w-5 h-5" />
                    {isEn ? 'Challenge a friend' : '친구에게 도전장 보내기'}
                </button>
                <button
                    type="button"
                    onClick={handleImage}
                    className="flex items-center justify-center gap-2 px-4 py-4 rounded-xl break-keep border border-border bg-card hover:bg-accent text-foreground font-bold transition-colors"
                >
                    <ImageIcon className="w-5 h-5" />
                    {isEn ? 'Save as image' : '결과 이미지 저장'}
                </button>
            </div>
            {message && <p role="status" className="text-sm font-medium text-center text-foreground break-all">{message}</p>}
            {preview && (
                <figure className="space-y-2 text-center">
                    <img src={preview} alt={text} className="w-full max-w-xs mx-auto rounded-xl border border-border" />
                    <figcaption className="text-xs text-muted-foreground">
                        {isEn ? 'On a phone, press and hold the image to save it.' : '휴대폰에서는 이미지를 길게 눌러 저장할 수 있어요.'}
                    </figcaption>
                </figure>
            )}
        </div>
    );
};

export default ShareResult;
