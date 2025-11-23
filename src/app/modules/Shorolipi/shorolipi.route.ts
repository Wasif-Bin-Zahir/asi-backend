import express from 'express'
import { ShorolipiController } from './shorolipi.controller'

const router = express.Router()

// Shorolipi Routes
router.post('/', ShorolipiController.createShorolipi)
router.get('/', ShorolipiController.getAllShorolipi)
router.get('/:id', ShorolipiController.getShorolipiById)
router.patch('/:id', ShorolipiController.updateShorolipi)
router.delete('/:id', ShorolipiController.deleteShorolipi)

export const ShorolipiRoutes = router
