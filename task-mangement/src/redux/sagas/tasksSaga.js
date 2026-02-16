import { call, put, takeEvery, delay } from 'redux-saga/effects';
import {
  addTaskRequest,
  addTaskSuccess,
  addTaskFailure,
  editTaskRequest,
  editTaskSuccess,
  editTaskFailure,
  deleteTaskRequest,
  deleteTaskSuccess,
  deleteTaskFailure,
} from '../slices/tasksSlice';

// Simulated API calls
function* addTaskSaga(action) {
  try {
    // Simulate API delay
    yield delay(500);
    
    const newTask = {
      ...action.payload,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    yield put(addTaskSuccess(newTask));
  } catch (error) {
    yield put(addTaskFailure(error.message));
  }
}

function* editTaskSaga(action) {
  try {
    // Simulate API delay
    yield delay(500);
    
    const updatedPayload = {
      ...action.payload,
      updates: {
        ...action.payload.updates,
        updatedAt: new Date().toISOString(),
      },
    };
    
    yield put(editTaskSuccess(updatedPayload));
  } catch (error) {
    yield put(editTaskFailure(error.message));
  }
}

function* deleteTaskSaga(action) {
  try {
    // Simulate API delay
    yield delay(500);
    
    yield put(deleteTaskSuccess(action.payload));
  } catch (error) {
    yield put(deleteTaskFailure(error.message));
  }
}

export function* watchTasksSaga() {
  yield takeEvery(addTaskRequest.type, addTaskSaga);
  yield takeEvery(editTaskRequest.type, editTaskSaga);
  yield takeEvery(deleteTaskRequest.type, deleteTaskSaga);
}
