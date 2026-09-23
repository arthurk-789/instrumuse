import Brand from './Brand';
import JourneyStepper from './JourneyStepper';

// Product pages own their local progress and decide how an unlocked stage opens.
function ProductLayout({ children, currentStage = 'discover', completedStages, availableStages, onStageSelect, headerActions }) {
  return (
    <div className="product-layout">
      <header className="product-header">
        <div className="home-container product-header__inner">
          <Brand />
          <JourneyStepper currentStage={currentStage} completedStages={completedStages} availableStages={availableStages} onStageSelect={onStageSelect} />
          <div className="product-header__actions">{headerActions}</div>
        </div>
      </header>
      {children}
    </div>
  );
}

export default ProductLayout;
