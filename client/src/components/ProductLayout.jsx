import AccountLink from './AccountLink';
import Brand from './Brand';
import JourneyStepper from './JourneyStepper';
import MoreMenu from './MoreMenu';

// Product pages reflect the shared journey state and decide how unlocked stages open.
function ProductLayout({ children, currentStage = 'discover', completedStages, availableStages, onStageSelect, headerActions, showJourneyStepper = true, quizPage = false }) {
  return (
    <div className={quizPage ? 'product-layout product-layout--quiz' : 'product-layout'}>
      <header className="product-header">
        <div className={`home-container product-header__inner${showJourneyStepper ? '' : ' product-header__inner--simple'}`}>
          <Brand to="/" />
          {showJourneyStepper && <JourneyStepper currentStage={currentStage} completedStages={completedStages} availableStages={availableStages} onStageSelect={onStageSelect} />}
          <div className="product-header__actions">
            {headerActions}
            <MoreMenu />
            <AccountLink />
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}

export default ProductLayout;
