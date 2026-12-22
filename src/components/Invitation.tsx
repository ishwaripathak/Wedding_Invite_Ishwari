import {useLanguage,useWeddingData} from '../i18n';
import { Ganesh, Ornament, Reveal, Lotus } from './Shared';
function GoldenSparkles() {
  return <span className="pathak-sparkles" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>;
}
export default function Invitation() {
  const d=useWeddingData();const {t}=useLanguage();
  return <section id="invitation" className="invitation section-pad">
    <Lotus className="corner-lotus left"/><Lotus className="corner-lotus right"/>
    <Reveal>
      <div className="pathak-invocations">
        <div className="devotional-invocation"><p>{t('tuljaInvocation')}</p><img className="devotional-photo" src="./devotional/tulja-bhavani-ranu.jpg" alt={t('tuljaInvocation')} width="1054" height="705" loading="lazy"/></div>
        <div className="ganesh-invocation"><Ganesh/><p className="sanskrit" lang="sa">॥ श्री गणेशाय नमः ॥</p></div>
        <div className="devotional-invocation"><p>{t('dattaInvocation')}</p><img className="devotional-photo" src="./devotional/gurudatt-maharaj.jpg" alt="Sadguru Shri Datt Maharaj (Dattatreya)" width="543" height="732" loading="lazy"/></div>
      </div>
      <p className="eyebrow gold">{t('mangalParinay')}</p>
      <p className="family-names">{t('dearGuests')}</p>
      <p className="invitation-copy pathak-copy">{d.invitation}</p>
      <h2 className="couple-names">{d.bride}</h2>
      <p className="script-word">{t('weds')}</p>
      <h2 className="couple-names">{d.groom}</h2>
      <p className="invitation-copy pathak-copy">{t('pathakGroomLineage')}</p>
      <p className="invitation-copy pathak-copy">{t('pathakWeddingInvitation')}</p>
      <div className="pathak-family-groups">
        <details className="pathak-dropdown"><summary>{t('pathakAffectionate')}<GoldenSparkles/></summary><ul>{(['pathakMember1','pathakMember2','pathakMember3','pathakMember4','pathakMember5','pathakMember6','pathakMember7','pathakMember8','pathakMember9','pathakMember10'] as const).map(key=><li key={key}>{t(key)}</li>)}</ul></details>
        <details className="pathak-dropdown"><summary>{t('pathakMaternal')}<GoldenSparkles/></summary><ul>{(['pathakMaternal1','pathakMaternal2','pathakMaternal3','pathakMaternal4'] as const).map(key=><li key={key}>{t(key)}</li>)}</ul></details>
        <details className="pathak-dropdown pathak-joy"><summary>{t('pathakJoyCalls')}<GoldenSparkles/></summary><ul>{(['pathakJoy1','pathakJoy2','pathakJoy3'] as const).map(key=><li key={key}>{t(key)}</li>)}</ul></details>
        <details className="pathak-dropdown pathak-heaven"><summary>{t('pathakHeaven')}<GoldenSparkles/></summary><p>{t('pathakHeavenName')}</p></details>
      </div>
      <p className="family-names">{t('pathakWelcome')}</p>
      <Ornament/>
    </Reveal>
  </section>;
}
