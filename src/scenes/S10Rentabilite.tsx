import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from '../theme';
import {KpiCard, Rise, SceneBackground, SectionHeader} from '../components/common';

export const S10Rentabilite: React.FC = () => {
  return (
    <SceneBackground>
      <AbsoluteFill style={{padding: '90px 130px'}}>
        <SectionHeader kicker="Rentabilité" title="Revenus locatifs estimés" />
        <div style={{display: 'flex', gap: 60, marginTop: 90}}>
          <KpiCard
            delay={35}
            width={780}
            accent={COLORS.teal}
            label="Loyer mensuel par unité"
            value="1 500 000 FCFA"
            sub="Hors service petit-déjeuner et piscine (rez-de-chaussée)"
          />
          <KpiCard
            delay={55}
            width={780}
            accent={COLORS.gold}
            label="Potentiel mensuel — 7 unités"
            value="10 500 000 FCFA"
            sub="Hors revenus complémentaires (shop-café, parking, services)"
          />
        </div>
        <Rise delay={85}>
          <div
            style={{
              marginTop: 80,
              padding: '36px 46px',
              borderRadius: 20,
              background: 'rgba(14,124,123,0.14)',
              border: `1px solid ${COLORS.teal}`,
              color: '#c3d3de',
              fontSize: 29,
              lineHeight: 1.5,
              maxWidth: 1620,
            }}
          >
            Un potentiel locatif annuel de <b style={{color: COLORS.gold}}>126 000 000 FCFA</b> à
            taux d&apos;occupation plein — soit plus de 3,5 fois le montant du prêt sollicité.
            Hypothèses à ajuster selon la commercialisation réelle.
          </div>
        </Rise>
      </AbsoluteFill>
    </SceneBackground>
  );
};
