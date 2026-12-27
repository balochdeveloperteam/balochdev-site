import { TbPlayerPause, TbPlayerPlay } from 'react-icons/tb';
import { HERO_ORBIT_RINGS } from '../../data/orbit';
import { useDataTheme } from '../../hooks/useDataTheme';
import lightMark from '../../../assets/BalochDevLogo/logo_white.svg';
import duskMark from '../../../assets/BalochDevLogo/logo_orange.svg';
import mark from '../../../assets/BalochDevLogo/logo_black.svg';
import './studioOrbit.css';

export default function StudioOrbit({paused, setPaused}) {
  const theme = useDataTheme();
  return <div className="studio-orbit" data-paused={paused}>
    <div className="orbit-art" aria-hidden="true">
      {HERO_ORBIT_RINGS.map(({id, icons, clockwise, durationSec}) =>
        <div className={'orbit-track orbit-'+id} key={id}
          style={{'--period':durationSec+'s', '--spin':clockwise?'1turn':'-1turn'}}>
          {icons.map(({Icon,label},i) =>
            <span key={label} style={{'--angle':(360*i/icons.length)+'deg'}}>
              <i title={label}><Icon/></i>
            </span>)}
        </div>)}
      <img src={theme==='light'?mark:theme==='dusk'?duskMark:lightMark} alt="" width="62" height="62"/>
    </div>
    <button type="button" aria-label={paused?'Play animation':'Pause animation'} onClick={()=>setPaused(!paused)}>
      {paused?<TbPlayerPlay aria-hidden/>:<TbPlayerPause aria-hidden/>}
    </button>
  </div>;
}
