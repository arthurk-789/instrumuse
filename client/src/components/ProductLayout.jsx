import Brand from './Brand';
import JourneyStepper from './JourneyStepper';

// Product pages reflect the shared journey state and decide how unlocked stages open.
function ProductLayout({ children, currentStage = 'discover', completedStages, availableStages, onStageSelect, headerActions }) {
  return (
    <div className="product-layout">
      <header className="product-header">
        <div className="home-container product-header__inner">
          <Brand to="/" />
          <JourneyStepper currentStage={currentStage} completedStages={completedStages} availableStages={availableStages} onStageSelect={onStageSelect} />
          <div className="product-header__actions">{headerActions}</div>
        </div>
      </header>
      {children}
    </div>
  );
}

export default ProductLayout;
