import React from 'react';
import { useLocation } from 'react-router-dom';
import { findAbility } from '../data/abilities';
import { useLanguage } from '../context/LanguageContext';
import { challengeValue } from '../utils/challenge';
import { stripLang } from '../utils/localized';

/** Tops a test page that was opened from a friend's shared result. */
const ChallengeBanner = () => {
    const { pathname, search } = useLocation();
    const { lang } = useLanguage();
    const ability = findAbility(stripLang(pathname).slice(1));
    const rival = challengeValue(search, ability);
    if (rival === null) return null;

    return (
        <p className="max-w-2xl mx-auto mb-4 rounded-xl bg-amber-200 text-slate-900 px-5 py-3 text-center font-bold break-keep">
            {lang === 'en'
                ? `Your friend got ${ability.format(rival, true)}. Can you beat it?`
                : `친구 기록: ${ability.format(rival, false)}. 이길 수 있을까요?`}
        </p>
    );
};

export default ChallengeBanner;
