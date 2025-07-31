import type { SVGAttributes } from 'react';
import Notification from '@/assets/svg/Notification.svg?react';
import BlackDropdown from '@/assets/svg/DropDown.svg?react';
import Profile from '@/assets/svg/DropDown.svg?react';
import LeftArrow from '@/assets/svg/LeftArrow.svg?react';
import Dashboard from '@/assets/svg/Dashboard.svg?react';
import Appointment from '@/assets/svg/Appointment.svg?react';
import Client from '@/assets/svg/Client.svg?react';
import Calendar from '@/assets/svg/Calendar.svg?react';
import Chat from '@/assets/svg/Chat.svg?react';
import Settings from '@/assets/svg/Settings.svg?react';
import Logo from '@/assets/svg/Logo.svg?react';
import Phone from '@/assets/svg/Phone.svg?react';
import Close from '@/assets/svg/Close.svg?react';
import Search from '@/assets/svg/Search.svg?react';
import Loading from '@/assets/svg/Loading.svg?react';
import Mail from '@/assets/svg/Mail.svg?react';
import Website from '@/assets/svg/Website.svg?react';
import Facebook from '@/assets/svg/Facebook.svg?react';
import Instagram from '@/assets/svg/Instagram.svg?react';
import Arrow from '@/assets/svg/Arrow.svg?react';
import PasswordEye from '@/assets/svg/PasswordEye.svg?react';
import PasswordVisible from '@/assets/svg/PasswordVisible.svg?react';
import Spinner from '@/stories/Common/Loader/Spinner';
import { Image } from '@/stories/Common';
import LogoSecondary from '@/assets/svg/LogoSecondary.svg?react';
import Email from '@/assets/svg/Email.svg?react';
import Lock from '@/assets/svg/Lock.svg?react';
import Google from '@/assets/svg/Google.svg?react';
import FacebookLogo from '@/assets/svg/FacebookLogo.svg?react';
import User from '@/assets/svg/User.svg?react';
import InvalidCross from '@/assets/svg/InvalidCross.svg?react';
import ValidCheck from '@/assets/svg/ValidCheck.svg?react';
import TickCircle from '@/assets/svg/TickCircle.svg?react';
import Linear from '@/assets/svg/Linear.svg?react';
import BgHighlight from '@/assets/svg/BgHighlight.svg?react';
import LoadingLogin from '@/assets/svg/LoadingLogin.svg?react';
import LoadingLoginBigger from '@/assets/svg/LoadingLoginBigger.svg?react';
import LoginStar from '@/assets/svg/LoginStar.svg?react';
import Statistics from '@/assets/svg/Statistics.svg?react';
import ToggleArrow from '@/assets/svg/ToggleArrow.svg?react';
import LogOut from '@/assets/svg/Logout.svg?react';
import HelpSupport from '@/assets/svg/Help&Support.svg?react';
import DropdownArrow from '@/assets/svg/DropdownArrow.svg?react';
import SettingsBlank from '@/assets/svg/SettingsBlank.svg?react';
import Reminder from '@/assets/svg/Reminder.svg?react';
import MeetingLink from '@/assets/svg/MeetingLink.svg?react';
import AscSorting from '@/assets/svg/AscSorting.svg?react';
import DescSorting from '@/assets/svg/DescSorting.svg?react';
import Sorting from '@/assets/svg/Sorting.svg?react';
import PreviousArrow from '@/assets/svg/PreviousArrow.svg?react';
import NextArrow from '@/assets/svg/NextArrow.svg?react';
import Plus from '@/assets/svg/Plus.svg?react';
import Warning from '@/assets/svg/Warning.svg?react';
import Eye from '@/assets/svg/Eye.svg?react';
import Reschedule from '@/assets/svg/Reschedule.svg?react';
import TodoTimer from '@/assets/svg/TodoTimer.svg?react';
import TodoList from '@/assets/svg/TodoList.svg?react';
import Heart from '@/assets/svg/Heart.svg?react';
import TickCircleBlank from '@/assets/svg/TickCircleBlank.svg?react';
import Note from '@/assets/svg/Note.svg?react';
import Upload from '@/assets/svg/Upload.svg?react';
import Message from '@/assets/svg/Message.svg?react';
import Leaf from '@/assets/svg/Leaf.svg?react';
import HappyEmoji from '@/assets/svg/HappyEmoji.svg?react';
import LinearDailyMood from '@/assets/svg/LinearDailyMood.svg?react';
import ArcheryBoard from '@/assets/svg/ArcheryBoard.svg?react';
import CursorPointer from '@/assets/svg/CursorPointer.svg?react';
import Play from '@/assets/svg/Play.svg?react';
import Pause from '@/assets/svg/Pause.svg?react';
import Stop from '@/assets/svg/Stop.svg?react';
import Location from '@/assets/svg/Location.svg?react';
import DoubleMessage from '@/assets/svg/DoubleMessage.svg?react';
import Transaction from '@/assets/svg/Transaction.svg?react';
import Announcement from '@/assets/svg/Announcement.svg?react';
import CalendarLeftArrow from '@/assets/svg/CalendarLeftArrow.svg?react';
import CalendarRightArrow from '@/assets/svg/CalendarRightArrow.svg?react';
import SmallLogo from '@/assets/svg/SmallLogo.svg?react';
import AdminStaff from '@/assets/svg/AdminStaff.svg?react';
import Therapist from '@/assets/svg/Therapist.svg?react';
import List from '@/assets/svg/List.svg?react';

export type IconNameType =
  | 'notification'
  | 'dropDown'
  | 'profile'
  | 'leftarrow'
  | 'dashboard'
  | 'appointment'
  | 'client'
  | 'calendar'
  | 'chat'
  | 'settings'
  | 'logo'
  | 'phone'
  | 'close'
  | 'search'
  | 'loading'
  | 'mail'
  | 'website'
  | 'facebook'
  | 'instagram'
  | 'arrow'
  | 'logo-secondary'
  | 'passwordEye'
  | 'passwordVisible'
  | 'email'
  | 'lock'
  | 'google'
  | 'facebooklogo'
  | 'user'
  | 'invalidcross'
  | 'validcheck'
  | 'tickcircle'
  | 'linear'
  | 'bghighlight'
  | 'loadinglogin'
  | 'loadingloginbigger'
  | 'loginstar'
  | 'statistics'
  | 'toggleArrow'
  | 'logout'
  | 'helpsupport'
  | 'dropdownArrow'
  | 'settingsBlank'
  | 'reminder'
  | 'meetingLink'
  | 'ascSorting'
  | 'descSorting'
  | 'sorting'
  | 'previousArrow'
  | 'nextArrow'
  | 'plus'
  | 'warning'
  | 'eye'
  | 'reschedule'
  | 'todotimer'
  | 'todolist'
  | 'heart'
  | 'tickcircleblank'
  | 'note'
  | 'upload'
  | 'message'
  | 'leaf'
  | 'happyemoji'
  | 'lineardailymood'
  | 'archeryboard'
  | 'cursorpointer'
  | 'play'
  | 'pause'
  | 'stop'
  | 'location'
  | 'doublemessage'
  | 'transaction'
  | 'announcement'
  | 'calendarLeftArrow'
  | 'calendarRightArrow'
  | 'smallLogo'
  | 'adminStaff'
  | 'therapist'
  | 'list';

type IconProps = {
  name: IconNameType;
  iconType?: 'default' | 'custom';
  className?: string;
  svgWrapperClass?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  iIconStyle?: { backgroundColor: string };
  title?: string;
  isSpinner?: boolean;
  fill?: string;
  stroke?: string;
} & SVGAttributes<SVGElement>;

export const Icon = ({
  name,
  iconType = 'default',
  className = '',
  svgWrapperClass = '',
  iIconStyle,
  onClick,
  isSpinner,
  fill,
  stroke,
  ...restProps
}: IconProps) => {
  const style = {
    color: fill,
    stroke,
    ...iIconStyle,
  };
  const renderIcon = (icon: IconNameType) => {
    const iconProps = { ...restProps };

    switch (icon) {
      case 'notification':
        return <Notification {...iconProps} />;
      case 'dropDown':
        return <BlackDropdown {...iconProps} />;
      case 'profile':
        return <Profile {...iconProps} />;
      case 'leftarrow':
        return <LeftArrow {...iconProps} />;
      case 'dashboard':
        return <Dashboard {...iconProps} />;
      case 'appointment':
        return <Appointment {...iconProps} />;
      case 'client':
        return <Client {...iconProps} />;
      case 'calendar':
        return <Calendar {...iconProps} />;
      case 'chat':
        return <Chat {...iconProps} />;
      case 'settings':
        return <Settings {...iconProps} />;
      case 'logo':
        return <Logo {...iconProps} />;
      case 'phone':
        return <Phone {...iconProps} />;
      case 'close':
        return <Close {...iconProps} />;
      case 'search':
        return <Search {...iconProps} />;
      case 'loading':
        return <Loading {...iconProps} />;
      case 'mail':
        return <Mail {...iconProps} />;
      case 'website':
        return <Website {...iconProps} />;
      case 'facebook':
        return <Facebook {...iconProps} />;
      case 'instagram':
        return <Instagram {...iconProps} />;
      case 'arrow':
        return <Arrow {...iconProps} />;
      case 'logo-secondary':
        return <LogoSecondary {...iconProps} />;
      case 'passwordEye':
        return <PasswordEye {...iconProps} />;
      case 'passwordVisible':
        return <PasswordVisible {...iconProps} />;
      case 'email':
        return <Email {...iconProps} />;
      case 'lock':
        return <Lock {...iconProps} />;
      case 'google':
        return <Google {...iconProps} />;
      case 'facebooklogo':
        return <FacebookLogo {...iconProps} />;
      case 'user':
        return <User {...iconProps} />;
      case 'invalidcross':
        return <InvalidCross {...iconProps} />;
      case 'validcheck':
        return <ValidCheck {...iconProps} />;
      case 'tickcircle':
        return <TickCircle {...iconProps} />;
      case 'linear':
        return <Linear {...iconProps} />;
      case 'bghighlight':
        return <BgHighlight {...iconProps} />;
      case 'loadinglogin':
        return <LoadingLogin {...iconProps} />;
      case 'loadingloginbigger':
        return <LoadingLoginBigger {...iconProps} />;
      case 'loginstar':
        return <LoginStar {...iconProps} />;
      case 'statistics':
        return <Statistics {...iconProps} />;
      case 'toggleArrow':
        return <ToggleArrow {...iconProps} />;
      case 'logout':
        return <LogOut {...iconProps} />;
      case 'helpsupport':
        return <HelpSupport {...iconProps} />;
      case 'dropdownArrow':
        return <DropdownArrow {...iconProps} />;
      case 'settingsBlank':
        return <SettingsBlank {...iconProps} />;
      case 'reminder':
        return <Reminder {...iconProps} />;
      case 'meetingLink':
        return <MeetingLink {...iconProps} />;
      case 'ascSorting':
        return <AscSorting {...iconProps} />;
      case 'descSorting':
        return <DescSorting {...iconProps} />;
      case 'sorting':
        return <Sorting {...iconProps} />;
      case 'previousArrow':
        return <PreviousArrow {...iconProps} />;
      case 'nextArrow':
        return <NextArrow {...iconProps} />;
      case 'plus':
        return <Plus {...iconProps} />;
      case 'warning':
        return <Warning {...iconProps} />;
      case 'eye':
        return <Eye {...iconProps} />;
      case 'reschedule':
        return <Reschedule {...iconProps} />;
      case 'todotimer':
        return <TodoTimer {...iconProps} />;
      case 'todolist':
        return <TodoList {...iconProps} />;
      case 'heart':
        return <Heart {...iconProps} />;
      case 'tickcircleblank':
        return <TickCircleBlank {...iconProps} />;
      case 'note':
        return <Note {...iconProps} />;
      case 'upload':
        return <Upload {...iconProps} />;
      case 'message':
        return <Message {...iconProps} />;
      case 'leaf':
        return <Leaf {...iconProps} />;
      case 'happyemoji':
        return <HappyEmoji {...iconProps} />;
      case 'lineardailymood':
        return <LinearDailyMood {...iconProps} />;
      case 'archeryboard':
        return <ArcheryBoard {...iconProps} />;
      case 'cursorpointer':
        return <CursorPointer {...iconProps} />;
      case 'play':
        return <Play {...iconProps} />;
      case 'pause':
        return <Pause {...iconProps} />;
      case 'stop':
        return <Stop {...iconProps} />;
      case 'location':
        return <Location {...iconProps} />;
      case 'doublemessage':
        return <DoubleMessage {...iconProps} />;
      case 'transaction':
        return <Transaction {...iconProps} />;
      case 'announcement':
        return <Announcement {...iconProps} />;
      case 'calendarLeftArrow':
        return <CalendarLeftArrow {...iconProps} />;
      case 'calendarRightArrow':
        return <CalendarRightArrow {...iconProps} />;
      case 'smallLogo':
        return <SmallLogo {...iconProps} />;
      case 'adminStaff':
        return <AdminStaff {...iconProps} />;
      case 'therapist':
        return <Therapist {...iconProps} />;
      case 'list':
        return <List {...iconProps} />;
      default:
        return null;
    }
  };

  const renderIconContent = () => {
    if (iconType === 'default') {
      return isSpinner ? (
        <Spinner />
      ) : (
        <div className={svgWrapperClass}>{renderIcon(name)}</div>
      );
    }
    if (iconType === 'custom') {
      return <Image imgPath={name} isServerPath width={32} height={32} />;
    }
    return null;
  };

  return (
    <div className={className} onClick={onClick} style={style}>
      {renderIconContent()}
    </div>
  );
};

export default Icon;
