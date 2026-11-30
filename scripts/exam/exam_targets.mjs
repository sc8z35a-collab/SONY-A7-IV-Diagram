import {
  EXCLUDED_EXAM_UNITS,
  discoverRegisteredUnits,
  discoverUnitSubViews,
  resolveCertKey,
} from '../flow_adapters/sony_a7iv_cad/project_topology.mjs';

export function listExamTargets(repoRoot) {
  return discoverRegisteredUnits(repoRoot)
    .filter(({ unitId }) => !EXCLUDED_EXAM_UNITS.has(unitId))
    .flatMap(({ unitId }) => {
      const views = unitId === 'original' ? discoverUnitSubViews(repoRoot, unitId) : [];
      return views.length > 1
        ? views.map(({ subView, certKey }) => ({ unitId, subView, certKey }))
        : [{ unitId, subView: null, certKey: unitId }];
    });
}

export function selectUnitView(repoRoot, unitId, rawSubView, { certifiable = false } = {}) {
  if (!discoverRegisteredUnits(repoRoot).some((unit) => unit.unitId === unitId)) {
    throw new Error(`Unknown unit "${unitId}". See flow exec exam list.`);
  }
  if (certifiable && EXCLUDED_EXAM_UNITS.has(unitId)) throw new Error(`${unitId} is outside EXAM certification scope.`);
  if (rawSubView == null) return { unitId, subView: null, certKey: unitId };
  const subView = Number(rawSubView);
  if (!/^\d+$/.test(String(rawSubView)) || !Number.isSafeInteger(subView)
    || !discoverUnitSubViews(repoRoot, unitId).some((view) => view.subView === subView)) {
    throw new Error(`Unknown subview "${rawSubView}" for ${unitId}.`);
  }
  if (certifiable && unitId !== 'original') throw new Error(`Certify the whole ${unitId} unit. Use --check for a single view.`);
  return { unitId, subView, certKey: resolveCertKey(unitId, subView) };
}
